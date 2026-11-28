"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/ThemeToggle";

/** Grid position in characters: `col` from the left, `row` up from the bottom line. */
type Cell = { col: number; row: number };
type Vec = { x: number; y: number };
type Facing = 1 | -1;

type Bird =
  | { phase: "perched"; t: number; perch: Cell; facing: Facing; rest: number }
  | { phase: "takeoff"; t: number; pos: Vec; vel: Vec; target?: Vec }
  | { phase: "flying"; t: number; pos: Vec; vel: Vec; goal: Vec; retarget: number; flight: number; called?: boolean }
  | { phase: "landing"; t: number; pos: Vec; vel: Vec; perch: Cell };

type Phase = Bird["phase"];

/** Scene size in px, plus the measured width of one character. */
type Box = { w: number; h: number; ch: number };

const TICK_MS = 125;
const LINE = 16;
const SPEED = 44;
const CALLED_SPEED = 86;
const TAKEOFF_MS = 375;

const FRAMES: Record<Phase, readonly string[]> = {
  perched: ['(")>', '(")>', '(")>', '(")>', '(")>', '(")>', '(")>', '(")>', '(-)>', '(")>', '(")>', '(")>'],
  takeoff: ['\\(")/', "\\v/"],
  flying: ["\\v/", "-v-", "/v\\", "-v-"],
  landing: ["-v-", "~v~"],
};
const WIDEST = Math.max(...Object.values(FRAMES).flat().map((glyph) => glyph.length));

const MIRROR: Record<string, string> = { "<": ">", ">": "<", "(": ")", ")": "(", "/": "\\", "\\": "/" };
const mirror = (glyph: string) =>
  [...glyph]
    .reverse()
    .map((c) => MIRROR[c] ?? c)
    .join("");

// Rows run top to bottom; the cat sits in the blank cells at the bottom left.
const GROUND = [
  "                                               _|_",
  "'-._                                     __..--'| ",
  "    '-.________________________...---''''       | ",
  "                                                | ",
  "                                                | ",
  "                                                | ",
];
const COLS = Math.max(...GROUND.map((line) => line.length));
const PERCHES: readonly Cell[] = [
  { col: 10, row: 3 },
  { col: 20, row: 3 },
  { col: 47, row: 6 },
];
const CAT = { col: 1, ears: " /\\_/\\", body: " > ^ <" };

const DRIFTERS = [
  { art: "    .--.\n .-(    ).\n(___.__)__)", kind: "cloud", top: 0, col: 2, drift: 18, period: 47_000 },
  { art: "  .-.\n (   ).\n(___(__)", kind: "cloud", top: 10, col: 29, drift: 14, period: 61_000 },
  { art: "v", kind: "far", top: 82, col: 14, drift: 24, period: 83_000 },
] as const;

const SUN_FRAMES = [" \\ | /\n - ∘ -\n / | \\", "   |  \n - ∘ -\n   |  ", " \\ | /\n - ∘ -\n / | \\", " \\   /\n   ∘  \n /   \\"] as const;

const MOON_ART = "  .-'\n (\n  `-.";

const STARS = [
  { col: 3, top: 8, phase: 0 },
  { col: 11, top: 26, phase: 3 },
  { col: 17, top: 6, phase: 6 },
  { col: 24, top: 20, phase: 2 },
  { col: 31, top: 10, phase: 5 },
  { col: 37, top: 30, phase: 1 },
  { col: 8, top: 44, phase: 4 },
  { col: 28, top: 42, phase: 7 },
] as const;
const STAR_GLYPHS = [".", "·", "+", "·", ".", "·", "∘", "·"] as const;
const ZZZ_FRAMES = ["", "z", " z", "  Z", "  Z", ""] as const;

const START: Extract<Bird, { phase: "perched" }> = { phase: "perched", t: 0, perch: PERCHES[0], facing: -1, rest: 4200 };

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
const cellPos = (c: Cell, box: Box): Vec => ({ x: c.col * box.ch, y: c.row * LINE });

/** A random point in the open sky between the wire and the top edge. */
function skyGoal(box: Box): Vec {
  const low = Math.min(GROUND.length * LINE, Math.max(LINE * 3, box.h - LINE * 3));
  const high = Math.max(low + 12, box.h - 42);
  return { x: rand(0, Math.max(0, box.w - WIDEST * box.ch)), y: rand(low, high) };
}

/** Steers `vel` toward `goal` without exceeding `max` px/s, which bends paths into arcs. */
function steer(pos: Vec, vel: Vec, goal: Vec, max: number, grip: number): Vec {
  const dx = goal.x - pos.x;
  const dy = goal.y - pos.y;
  const dist = Math.hypot(dx, dy) || 1;
  const want = Math.min(max, dist * 2.4);
  return {
    x: vel.x + ((dx / dist) * want - vel.x) * grip,
    y: vel.y + ((dy / dist) * want - vel.y) * grip,
  };
}

/** The nearest point the bird can occupy, leaving room for its widest glyph. */
function reachable(p: Vec, box: Box): Vec {
  return { x: clamp(p.x, 0, Math.max(0, box.w - WIDEST * box.ch)), y: clamp(p.y, LINE, Math.max(LINE, box.h - LINE)) };
}

function move(pos: Vec, vel: Vec, box: Box, dt: number): Vec {
  return reachable({ x: pos.x + vel.x * dt, y: pos.y + vel.y * dt }, box);
}

function step(bird: Bird, box: Box, ms: number): Bird {
  const dt = ms / 1000;
  const t = bird.t + ms;
  switch (bird.phase) {
    case "perched": {
      if (t < bird.rest) return { ...bird, t };
      const pos = cellPos(bird.perch, box);
      return { phase: "takeoff", t: 0, pos, vel: { x: bird.facing * 26, y: 42 } };
    }
    case "takeoff": {
      const pos = move(bird.pos, bird.vel, box, dt);
      if (t < TAKEOFF_MS) return { ...bird, t, pos };
      if (bird.target) {
        return {
          phase: "flying",
          t: 0,
          pos,
          vel: bird.vel,
          goal: bird.target,
          retarget: 3000,
          flight: rand(8000, 14000),
          called: true,
        };
      }
      return { phase: "flying", t: 0, pos, vel: bird.vel, goal: skyGoal(box), retarget: rand(2000, 4000), flight: rand(8500, 14500) };
    }
    case "flying": {
      if (t > bird.flight && !bird.called) {
        const perch = PERCHES[Math.floor(Math.random() * PERCHES.length)];
        return { phase: "landing", t: 0, pos: bird.pos, vel: bird.vel, perch };
      }
      const dist = Math.hypot(bird.goal.x - bird.pos.x, bird.goal.y - bird.pos.y);
      const near = dist < (bird.called ? 14 : 18);
      if (bird.called && near) {
        return { ...bird, t, called: false, goal: skyGoal(box), retarget: rand(2000, 3500) };
      }
      const fresh = !bird.called && (near || bird.retarget <= ms);
      const goal = fresh ? skyGoal(box) : bird.goal;
      const retarget = fresh ? rand(2000, 4000) : bird.retarget - ms;
      const vel = steer(bird.pos, bird.vel, goal, bird.called ? CALLED_SPEED : SPEED, bird.called ? 0.16 : 0.05);
      return { ...bird, t, goal, retarget, vel, pos: move(bird.pos, vel, box, dt) };
    }
    case "landing": {
      const target = reachable(cellPos(bird.perch, box), box);
      if (Math.hypot(target.x - bird.pos.x, target.y - bird.pos.y) < 2.5) {
        const facing: Facing = bird.vel.x < 0 ? -1 : 1;
        return { phase: "perched", t: 0, perch: bird.perch, facing, rest: rand(4000, 8500) };
      }
      const vel = steer(bird.pos, bird.vel, target, SPEED, 0.22);
      return { ...bird, t, vel, pos: move(bird.pos, vel, box, dt) };
    }
  }
}

function startle(bird: Bird): Bird {
  return bird.phase === "perched" ? { ...bird, rest: 0 } : bird;
}

function callBird(bird: Bird, target: Vec, box: Box): Bird {
  const goal = reachable(target, box);
  if (bird.phase === "perched") {
    const pos = cellPos(bird.perch, box);
    const dir = goal.x >= pos.x ? 1 : -1;
    return { phase: "takeoff", t: 0, pos, vel: { x: dir * 32, y: 48 }, target: goal };
  }
  return {
    phase: "flying",
    t: 0,
    pos: bird.pos,
    vel: bird.vel,
    goal,
    retarget: 3200,
    flight: rand(8000, 14000),
    called: true,
  };
}

/** Where the bird is drawn and which glyph it shows on clock tick `n`, kept whole inside the box. */
function pose(bird: Bird, box: Box, n: number): { at: Vec; glyph: string } {
  const frames = FRAMES[bird.phase];
  const frame = frames[n % frames.length];
  const glyph = bird.phase === "perched" && bird.facing === -1 ? mirror(frame) : frame;
  const base = bird.phase === "perched" ? cellPos(bird.perch, box) : bird.pos;
  const bob = bird.phase === "flying" ? Math.sin(n * (Math.PI / 2)) * 1.5 : 0;
  return {
    at: { x: clamp(base.x, 0, Math.max(0, box.w - glyph.length * box.ch)), y: clamp(base.y + bob, 0, Math.max(0, box.h - LINE)) },
    glyph,
  };
}

/** The cat watches the bird, tracks the pointer when perched, purrs when petted, and dozes off once settled. */
function catFace(bird: Bird, box: Box, pointerX: number | null, catHappy: boolean): { face: string; sleeping: boolean } {
  if (catHappy) return { face: "( ^.^ )", sleeping: false };
  const catCenter = (CAT.col + 3) * box.ch;
  if (bird.phase !== "perched") {
    const offset = bird.pos.x - catCenter;
    if (offset < -36) return { face: "(o.o  )", sleeping: false };
    if (offset > 36) return { face: "(  o.o)", sleeping: false };
    return { face: "( ^.^ )", sleeping: false };
  }
  if (pointerX !== null) {
    const offset = pointerX - catCenter;
    if (offset < -28) return { face: "(o.o  )", sleeping: false };
    if (offset > 28) return { face: "(  o.o)", sleeping: false };
    return { face: "( o.o )", sleeping: false };
  }
  if (bird.t > 1800) return { face: "( -.- )", sleeping: true };
  return { face: "( o.o )", sleeping: false };
}

const translate = (at: Vec) => `translate(${at.x.toFixed(1)}px, ${(-at.y).toFixed(1)}px)`;

/** The framed band under the hero: day/night sky, wire, cat, and an interactive bird. */
export function SkyScene() {
  const theme = useTheme();
  const sceneRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const groundRef = useRef<HTMLPreElement>(null);
  const birdRef = useRef<HTMLSpanElement>(null);
  const faceRef = useRef<HTMLSpanElement>(null);
  const zzzRef = useRef<HTMLSpanElement>(null);
  const catRef = useRef<HTMLPreElement>(null);
  const sunRef = useRef<HTMLPreElement>(null);
  const crumbRef = useRef<HTMLSpanElement>(null);
  const drifterRefs = useRef<(HTMLPreElement | null)[]>([]);
  const starRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const scene = sceneRef.current!;
    const art = artRef.current!;
    const ground = groundRef.current!;
    const birdEl = birdRef.current!;
    const faceEl = faceRef.current!;
    const zzzEl = zzzRef.current!;
    const catEl = catRef.current!;
    const sunEl = sunRef.current!;
    const crumbEl = crumbRef.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");

    let bird: Bird = START;
    let n = 0;
    let onScreen = false;
    let pointerX: number | null = null;
    let catHappyUntil = 0;
    let crumbPos: Vec | null = null;
    let crumbUntil = 0;
    let timer: ReturnType<typeof setInterval> | undefined;
    const box: Box = { w: 0, h: 0, ch: 0 };

    function measure() {
      box.w = art.clientWidth;
      box.h = art.clientHeight;
      box.ch = ground.getBoundingClientRect().width / COLS;
    }

    function render() {
      const now = n * TICK_MS;
      const { at, glyph } = pose(bird, box, n);
      birdEl.style.transform = translate(at);
      if (birdEl.textContent !== glyph) birdEl.textContent = glyph;

      const { face, sleeping } = catFace(bird, box, pointerX, now < catHappyUntil);
      if (faceEl.textContent !== face) faceEl.textContent = face;

      const zGlyph = sleeping ? ZZZ_FRAMES[Math.floor(n / 6) % ZZZ_FRAMES.length] : "";
      if (zzzEl.textContent !== zGlyph) zzzEl.textContent = zGlyph;

      DRIFTERS.forEach((d, i) => {
        const el = drifterRefs.current[i];
        if (!el) return;
        const x = Math.sin((now / d.period) * 2 * Math.PI) * d.drift;
        el.style.transform = `translateX(${x.toFixed(1)}px)`;
      });

      const sunText = SUN_FRAMES[Math.floor(n / 10) % SUN_FRAMES.length];
      if (sunEl.textContent !== sunText) sunEl.textContent = sunText;

      STARS.forEach((s, i) => {
        const el = starRefs.current[i];
        if (!el) return;
        const g = STAR_GLYPHS[(Math.floor(n / 7) + s.phase) % STAR_GLYPHS.length];
        if (el.textContent !== g) el.textContent = g;
      });

      if (crumbPos && (now > crumbUntil || (bird.phase === "flying" && !bird.called))) {
        crumbPos = null;
      }
      if (crumbPos) {
        crumbEl.style.opacity = "1";
        crumbEl.style.transform = translate(crumbPos);
      } else if (crumbEl.style.opacity !== "0") {
        crumbEl.style.opacity = "0";
      }
    }

    function bounceWire(dip: number) {
      if (reduce.matches) return;
      ground.animate(
        [{ transform: "translateY(0)" }, { transform: `translateY(${dip}px)` }, { transform: "translateY(0)" }],
        { duration: 200, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
      );
    }

    function tick() {
      n += 1;
      const prev = bird;
      bird = step(bird, box, TICK_MS);
      if (prev.phase === "perched" && bird.phase === "takeoff" && prev.perch.row === 3) {
        bounceWire(1.5);
      } else if (prev.phase === "landing" && bird.phase === "perched" && bird.perch.row === 3) {
        bounceWire(2);
      }
      render();
    }

    function sync() {
      if (reduce.matches && bird.phase !== "perched") {
        bird = START;
        crumbPos = null;
        measure();
        render();
      }
      const run = onScreen && document.visibilityState === "visible" && !reduce.matches;
      if (run && timer === undefined) {
        measure();
        timer = setInterval(tick, TICK_MS);
      } else if (!run && timer !== undefined) {
        clearInterval(timer);
        timer = undefined;
      }
    }

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    io.observe(art);

    const ro = new ResizeObserver(measure);
    ro.observe(art);
    ro.observe(ground);

    const onBirdEnter = () => {
      if (reduce.matches) return;
      bird = startle(bird);
    };

    const onCatInteract = (e: Event) => {
      e.stopPropagation();
      catHappyUntil = n * TICK_MS + 1800;
      if (!reduce.matches) {
        catEl.animate(
          [{ transform: "translateY(0)" }, { transform: "translateY(-1.5px)" }, { transform: "translateY(0)" }],
          { duration: 180, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
        );
      }
      render();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = art.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
    };

    const onPointerLeave = () => {
      pointerX = null;
    };

    const onSceneClick = (e: MouseEvent) => {
      if (reduce.matches) return;
      measure();
      const rect = art.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = rect.bottom - e.clientY;
      const target = reachable({ x: clickX - box.ch * 1.5, y: Math.max(LINE * 2, clickY) }, box);
      crumbPos = { x: clamp(clickX, 4, Math.max(4, box.w - 8)), y: clamp(clickY, LINE, Math.max(LINE, box.h - LINE)) };
      crumbUntil = n * TICK_MS + 3000;
      const prev = bird;
      bird = callBird(bird, target, box);
      if (prev.phase === "perched" && prev.perch.row === 3) bounceWire(1.5);
      crumbEl.animate(
        [
          { transform: `${translate(crumbPos)} scale(0.6)`, opacity: 0 },
          { transform: `${translate(crumbPos)} scale(1)`, opacity: 1 },
        ],
        { duration: 160, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
      );
      render();
    };

    birdEl.addEventListener("pointerenter", onBirdEnter);
    catEl.addEventListener("pointerenter", onCatInteract);
    catEl.addEventListener("click", onCatInteract);
    scene.addEventListener("pointermove", onPointerMove);
    scene.addEventListener("pointerleave", onPointerLeave);
    scene.addEventListener("click", onSceneClick);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);

    return () => {
      clearInterval(timer);
      io.disconnect();
      ro.disconnect();
      birdEl.removeEventListener("pointerenter", onBirdEnter);
      catEl.removeEventListener("pointerenter", onCatInteract);
      catEl.removeEventListener("click", onCatInteract);
      scene.removeEventListener("pointermove", onPointerMove);
      scene.removeEventListener("pointerleave", onPointerLeave);
      scene.removeEventListener("click", onSceneClick);
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div className="scene" data-sky={theme} ref={sceneRef} aria-hidden="true">
      <div className="scene-art" ref={artRef}>
        <div className="scene-day">
          {DRIFTERS.map((d, i) => (
            <pre
              key={i}
              className={`scene-${d.kind}`}
              style={{ top: d.top, left: `${d.col}ch` }}
              ref={(el) => {
                drifterRefs.current[i] = el;
              }}
            >
              {d.art}
            </pre>
          ))}
          <pre className="scene-sun" ref={sunRef} style={{ top: 2, left: "41ch" }}>
            {SUN_FRAMES[0]}
          </pre>
        </div>
        <div className="scene-night">
          {STARS.map((s, i) => (
            <span
              key={i}
              className="scene-star"
              style={{ top: s.top, left: `${s.col}ch` }}
              ref={(el) => {
                starRefs.current[i] = el;
              }}
            >
              {STAR_GLYPHS[s.phase % STAR_GLYPHS.length]}
            </span>
          ))}
          <pre className="scene-moon" style={{ top: 4, left: "42ch" }}>
            {MOON_ART}
          </pre>
        </div>
        <pre className="scene-ground" ref={groundRef}>
          {GROUND.join("\n")}
        </pre>
        <span className="scene-zzz" ref={zzzRef} style={{ left: `${CAT.col + 7}ch`, bottom: `${LINE * 3}px` }} />
        <pre className="scene-cat" ref={catRef} style={{ left: `${CAT.col}ch` }}>
          {CAT.ears}
          {"\n"}
          <span ref={faceRef}>{catFace(START, { w: 0, h: 0, ch: 0 }, null, false).face}</span>
          {"\n"}
          {CAT.body}
        </pre>
        <span className="scene-crumb" ref={crumbRef} style={{ opacity: 0 }}>
          ∘
        </span>
        <span
          className="scene-bird"
          ref={birdRef}
          style={{ transform: `translate(${START.perch.col}ch, ${-START.perch.row * LINE}px)` }}
        >
          {mirror(FRAMES.perched[0])}
        </span>
      </div>
      <span className="scene-hint">click sky to call</span>
    </div>
  );
}

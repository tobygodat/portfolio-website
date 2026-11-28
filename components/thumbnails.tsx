"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Project } from "@/content/site";

export type ThumbProps = { active?: boolean };

function useStep(active: boolean, count: number, ms: number): number {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let n = 0;
    const advance = () => {
      n = (n + 1) % count;
      setStep(n);
    };
    const kickoff = setTimeout(advance, 80);
    const id = setInterval(advance, ms);
    return () => {
      clearTimeout(kickoff);
      clearInterval(id);
    };
  }, [active, count, ms]);

  return active ? step : 0;
}

function Hl({ on = true, children }: { on?: boolean; children: ReactNode }) {
  return on ? <span className="hl">{children}</span> : <>{children}</>;
}

function Fiada({ active = false }: ThumbProps) {
  const step = useStep(active, 7, 300);
  const lit = (idx: number) => step === 0 || step >= idx;
  const ping = step === 5 || step === 6;

  return (
    <pre className="thumb-art thumb-fiada">
      {" ·  ·    ∘   ·      ·   ·\n    ·  "}
      <Hl on={lit(1)}>●───●</Hl>
      {"     ·     "}
      <Hl on={ping}>{ping ? "●" : "∘"}</Hl>
      {"\n ∘     "}
      <Hl on={lit(2)}>│</Hl>
      {"   ·  ·    ·\n   ·   "}
      <Hl on={lit(3)}>●──────●</Hl>
      {"   ·   ·\n ·        ·   "}
      <Hl on={lit(4)}>│</Hl>
      {"  ∘     ·\n    ∘  ·      "}
      <Hl on={lit(5)}>●───●</Hl>
      {"  ·\n ·   ·    ·      ·    ∘"}
    </pre>
  );
}

function Inkling({ active = false }: ThumbProps) {
  const step = useStep(active, 4, 800);
  const accepted = step === 2;
  const secondEdit = step === 3;

  return (
    <pre className="thumb-art thumb-inkling">
      {"inbox   library   "}
      <span className="ink">writing</span>
      {"\n─────────────────────────────\nthe rain came in sideways\noff the river, and the\n"}
      {accepted ? (
        <>
          {"town went "}
          <Hl>quiet</Hl>
          {".             "}
        </>
      ) : secondEdit ? (
        <>
          {"town went [-quiet-]"}
          <Hl>{"{+hushed+}"}</Hl>
        </>
      ) : (
        <>
          {"town went [-still-]"}
          <Hl>{"{+quiet+}"}</Hl>
          {"."}
        </>
      )}
      {"\n\n        "}
      {accepted ? (
        <>
          <Hl>✓ kept</Hl>
          {"   ↩ undo"}
        </>
      ) : (
        <>
          <Hl on={step !== 1}>✓ keep</Hl>
          {step === 1 ? " " : "   "}
          {step === 1 ? <span className="ink">· applied</span> : "✗ skip"}
        </>
      )}
    </pre>
  );
}

function SlsgId({ active = false }: ThumbProps) {
  const step = useStep(active, 5, 580);
  const bumped = step >= 1;
  const syncing = step === 2;
  const synced = step >= 3;

  return (
    <pre className="thumb-art thumb-slsg">
      <span className="ink">U12 · pitchside</span>
      {"\n─────────────────────────\n#04   ●●●○○  3.0\n#07   ●●○○○  2.5\n"}
      <Hl>{bumped ? "#11   ●●●●●  5.0" : "#11   ●●●●○  4.5"}</Hl>
      {"\n#15   ●●●○○  3.5\n─────────────────────────\n"}
      {synced ? (
        <Hl>✓ synced · 2026-27 sheet</Hl>
      ) : syncing ? (
        <Hl>syncing to sheet...</Hl>
      ) : bumped ? (
        "offline · 2 edits queued"
      ) : (
        "offline · 1 edit queued"
      )}
    </pre>
  );
}

const SPINNER = ["-", "\\", "|", "/"] as const;

function Keystone({ active = false }: ThumbProps) {
  const step = useStep(active, 8, 360);
  const spin = active ? SPINNER[step % SPINNER.length] : " ";
  const codexLive = step >= 3 && step <= 5;
  const recovered = step === 0 || step >= 4;
  const verified = step === 0 || step >= 5;

  return (
    <pre className="thumb-art thumb-keystone">
      {"┌ keystone ───────────────┐\n│ "}
      <span className="ink">claude</span>
      {"   "}
      <Hl on={active}>●</Hl>
      {` running   ${spin}  │\n│ `}
      <span className="ink">codex</span>
      {"    "}
      {codexLive ? (
        <>
          <Hl>●</Hl>
          {` running   ${spin}  │\n│ `}
        </>
      ) : (
        "○ waiting      │\n│ "
      )}
      <span className="ink">mcp</span>
      {"      agents linked  │\n├─────────────────────────┤\n│ "}
      <Hl on={recovered}>↩ recovered from log</Hl>
      {"    │\n│ "}
      <Hl on={verified}>✓ nothing resent</Hl>
      {"        │\n└─────────────────────────┘"}
    </pre>
  );
}

const STILLTYPE_TEXT = "the now familiar weather turned";
const STILLTYPE_BASE = 12; // "the now fami|"
const STILLTYPE_END = 24; // "the now familiar weather|"
const PAIRS: readonly [number, number][] = [
  [0, 2], // th
  [5, 7], // ow
  [22, 24], // er
];

function renderStilltype(cursor: number, typing: boolean) {
  const nodes: ReactNode[] = [];
  let i = 0;
  while (i < STILLTYPE_TEXT.length) {
    if (i === cursor) {
      nodes.push(<span key="caret" className={typing ? "caret caret-typing" : "caret"} />);
    }
    const pair = PAIRS.find(([start]) => start === i);
    if (pair) {
      const [start, end] = pair;
      if (cursor > start && cursor < end) {
        nodes.push(
          <span key={`p-${start}-a`} className="ink pair">
            {STILLTYPE_TEXT.slice(start, cursor)}
          </span>,
        );
        nodes.push(<span key="caret-mid" className={typing ? "caret caret-typing" : "caret"} />);
        nodes.push(
          <span key={`p-${start}-b`} className="pair pair-next">
            {STILLTYPE_TEXT.slice(cursor, end)}
          </span>,
        );
      } else {
        const typed = cursor >= end;
        nodes.push(
          <span key={`p-${start}`} className={typed ? "ink pair" : "pair pair-next"}>
            {STILLTYPE_TEXT.slice(start, end)}
          </span>,
        );
      }
      i = end;
      continue;
    }
    const ch = STILLTYPE_TEXT[i];
    nodes.push(
      i < cursor ? (
        <span key={i} className="ink">
          {ch}
        </span>
      ) : (
        ch
      ),
    );
    i += 1;
  }
  return nodes;
}

function Stilltype({ active = false }: ThumbProps) {
  const step = useStep(active, 17, 130);
  const cursor = active ? Math.min(STILLTYPE_END, STILLTYPE_BASE + step) : STILLTYPE_BASE;
  const erHit = cursor >= 24;

  return (
    <div className="thumb-stilltype">
      <span className="thumb-note">
        weak pairs: th · ow · {erHit ? <Hl>er</Hl> : "er"}
      </span>
      <p className="thumb-typing">{renderStilltype(cursor, active)}</p>
      <span className="thumb-note">
        p95 keydown → paint · 64 → {erHit ? <Hl>32 ms</Hl> : "32 ms"}
      </span>
    </div>
  );
}

function Vidarpm({ active = false }: ThumbProps) {
  const step = useStep(active, 4, 620);
  const goodPicked = step >= 1;
  const saving = step === 1;

  return (
    <pre className="thumb-art thumb-vidarpm">
      <span className="ink">check-in · demo patient</span>
      {"\n─────────────────────────\nhow are you feeling?\n  ○ rough  "}
      {goodPicked ? (
        <>
          {"○ okay  "}
          <Hl>● good</Hl>
        </>
      ) : (
        "● okay  ○ good"
      )}
      {"\nany new symptoms?\n  ● no     ○ yes\n─────────────────────────\n"}
      {saving ? "saving check-in..." : <Hl>✓ check-in saved</Hl>}
    </pre>
  );
}

/** One drawing per project, keyed by id so a new project fails to compile until it has one. */
export const thumbnails: Record<Project["id"], (props: ThumbProps) => ReactNode> = {
  fiada: Fiada,
  inkling: Inkling,
  "slsg-id": SlsgId,
  keystone: Keystone,
  stilltype: Stilltype,
  vidarpm: Vidarpm,
};

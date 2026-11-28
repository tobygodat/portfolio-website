"use client";

import { useEffect, useState, type ReactNode } from "react";
import { thumbnails } from "@/components/thumbnails";
import { projects, type Project } from "@/content/site";

/* Prototype only (?layout=ledger|monitor). Each stat is lifted word for word from the project's summary. */
const stats: Record<Project["id"], string> = {
  fiada: "81 of 88 calls matched",
  inkling: "Rust core through UniFFI",
  "slsg-id": "2,000+ players",
  keystone: "never resends an interrupted request",
  stilltype: "64 → 32\u00A0ms p95",
};

const byId = (id: Project["id"]) => projects.find((p) => p.id === id)!;

function Links({ project }: { project: Project }) {
  return project.links.map((l) =>
    l.href ? (
      <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
        {l.label} ↗
      </a>
    ) : (
      <span key={l.label}>{l.label}</span>
    ),
  );
}

function Details({ project }: { project: Project }) {
  return (
    <>
      <p className="kicker">{[project.award, project.context].filter(Boolean).join(" · ")}</p>
      <p className="summary">{project.summary}</p>
      <p className="chips">
        {project.stack.map((s) => (
          <span key={s} className="chip">
            {s}
          </span>
        ))}
      </p>
    </>
  );
}

function LedgerRow({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const Thumb = thumbnails[project.id];
  const panel = `ledger-${project.id}`;
  return (
    <li className="lrow" data-open={open || undefined}>
      <div className="lrow-head">
        <button type="button" className="lrow-toggle" aria-expanded={open} aria-controls={panel} onClick={() => setOpen(!open)}>
          <span className="lrow-line">
            <span className="lrow-name">{project.name}</span>
            <span className="lrow-stat">{stats[project.id]}</span>
          </span>
          <span className="lrow-pitch">{project.kind}</span>
          <span className="lrow-chev" aria-hidden="true">
            +
          </span>
        </button>
        <p className="lrow-links">
          <Links project={project} />
        </p>
      </div>
      <div id={panel} className="fold" inert={!open}>
        <div className="fold-inner">
          <div className="lrow-body">
            <div className="thumb" aria-hidden="true">
              <Thumb />
            </div>
            <Details project={project} />
          </div>
        </div>
      </div>
    </li>
  );
}

export function Ledger({ flagship }: { flagship: ReactNode }) {
  const groups: [string, Project["id"][]][] = [
    ["Personal", ["inkling", "keystone", "stilltype"]],
    ["Built for teams", ["slsg-id"]],
  ];
  return (
    <>
      {flagship}
      {groups.map(([label, ids]) => (
        <div key={label} className="ledger-group">
          <h3 className="ledger-label">{label}</h3>
          <ul className="ledger">
            {ids.map((id) => (
              <LedgerRow key={id} project={byId(id)} />
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const recovery = [
  ["↺ replaying log ·", ""],
  ["↺ replaying log · ·", ""],
  ["↺ replaying log · · ·", ""],
  ["↺ recovered from log", ""],
  ["↺ recovered from log", "✓ nothing resent"],
];

function KeystoneReplay() {
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    if (reducedMotion()) {
      const id = setTimeout(() => setFrame(recovery.length - 1), 0);
      return () => clearTimeout(id);
    }
    const id = setInterval(() => setFrame((f) => Math.min(f + 1, recovery.length - 1)), 380);
    return () => clearInterval(id);
  }, []);
  const [a, b] = recovery[frame];
  const pad = (s: string) => s.padEnd(24);
  return (
    <pre className="thumb-art thumb-keystone">
      {"┌ keystone ───────────────┐\n│ "}
      <span className="ink">claude</span>
      {frame < 3 ? "   ○ restarting   │\n│ " : "   ● running      │\n│ "}
      <span className="ink">codex</span>
      {"    ○ waiting      │\n│ "}
      <span className="ink">mcp</span>
      {"      agents linked  │\n├─────────────────────────┤\n│ "}
      <span className="hl">{pad(a)}</span>
      {"│\n│ "}
      <span className="hl">{pad(b)}</span>
      {"│\n└─────────────────────────┘"}
    </pre>
  );
}

export function Monitor() {
  const [active, setActive] = useState(0);
  const [replay, setReplay] = useState(0);
  const project = projects[active];
  const Thumb = thumbnails[project.id];
  const step = (d: number) => setActive((active + d + projects.length) % projects.length);
  return (
    <>
      <div className="monitor">
        <div className="monitor-bar">
          <span className="monitor-path" aria-hidden="true">
            ~/projects/{project.id}
          </span>
          {project.id === "keystone" && (
            <button type="button" className="monitor-btn" onClick={() => setReplay(replay + 1)}>
              ↺ replay
            </button>
          )}
          <span className="stepper">
            <button type="button" className="monitor-btn" aria-label="Previous project" onClick={() => step(-1)}>
              ‹
            </button>
            <span aria-live="polite">
              {active + 1}/{projects.length}
            </span>
            <button type="button" className="monitor-btn" aria-label="Next project" onClick={() => step(1)}>
              ›
            </button>
          </span>
        </div>
        <div className="thumb monitor-screen" aria-hidden="true">
          <div key={`${project.id}-${replay}`} className="monitor-frame">
            {project.id === "keystone" ? <KeystoneReplay /> : <Thumb />}
          </div>
        </div>
      </div>
      <ul className="mindex">
        {projects.map((p, i) => (
          <li
            key={p.id}
            className="mrow"
            data-active={i === active || undefined}
            onPointerMove={(e) => e.pointerType === "mouse" && i !== active && setActive(i)}
          >
            <button
              type="button"
              className="mrow-toggle"
              aria-expanded={i === active}
              aria-controls={`monitor-${p.id}`}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className="mrow-name">{p.name}</span>
              <span className="mrow-pitch">{p.kind}</span>
            </button>
            <div id={`monitor-${p.id}`} className="fold" inert={i !== active}>
              <div className="fold-inner">
                <div className="mrow-body">
                  <Details project={p} />
                  <p className="lrow-links">
                    <Links project={p} />
                  </p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

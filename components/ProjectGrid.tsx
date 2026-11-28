"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "@/components/ThemeToggle";
import { thumbnails } from "@/components/thumbnails";
import { projectGroups, type Project } from "@/content/site";

const allProjects: Project[] = projectGroups.flatMap((g) => g.projects);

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

export function ProjectGrid() {
  const theme = useTheme();
  const dark = theme === "dark";
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState<Project | null>(null);
  const [hoveredId, setHoveredId] = useState<Project["id"] | null>(null);
  const [focusedId, setFocusedId] = useState<Project["id"] | null>(null);

  const OpenThumb = open && thumbnails[open.id];
  const openIndex = open ? allProjects.findIndex((p) => p.id === open.id) : -1;
  const prevProject = openIndex >= 0 ? allProjects[(openIndex - 1 + allProjects.length) % allProjects.length] : null;
  const nextProject = openIndex >= 0 ? allProjects[(openIndex + 1) % allProjects.length] : null;

  function show(project: Project, button: HTMLButtonElement) {
    opener.current = button;
    flushSync(() => {
      setOpen(project);
    });
    dialog.current?.showModal();
  }

  function stepProject(delta: -1 | 1) {
    setOpen((curr) => {
      if (!curr) return null;
      const idx = allProjects.findIndex((p) => p.id === curr.id);
      return allProjects[(idx + delta + allProjects.length) % allProjects.length];
    });
    if (dialog.current) dialog.current.scrollTop = 0;
  }

  const isOpen = open !== null;
  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        const delta = e.key === "ArrowLeft" ? -1 : 1;
        setOpen((curr) => {
          if (!curr) return null;
          const idx = allProjects.findIndex((p) => p.id === curr.id);
          return allProjects[(idx + delta + allProjects.length) % allProjects.length];
        });
        if (dialog.current) dialog.current.scrollTop = 0;
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <>
      {projectGroups.map((group) => (
        <div key={group.title} className="group">
          <h3 className="group-title">{group.title}</h3>
          <ul className="tiles">
            {group.projects.map((p) => {
              const Thumb = thumbnails[p.id];
              const isActive = hoveredId === p.id || focusedId === p.id;
              return (
                <li
                  key={p.id}
                  className="tile"
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setHoveredId(p.id);
                  }}
                  onPointerLeave={() => setHoveredId((id) => (id === p.id ? null : id))}
                >
                  <div className="thumb tile-well" aria-hidden="true">
                    <Thumb active={isActive} />
                  </div>
                  <div className="tile-body">
                    <div className="tile-head">
                      <h4 className="tile-name">
                        <button
                          type="button"
                          aria-haspopup="dialog"
                          onFocus={() => setFocusedId(p.id)}
                          onBlur={() => setFocusedId((id) => (id === p.id ? null : id))}
                          onClick={(e) => show(p, e.currentTarget)}
                        >
                          {p.name}
                        </button>
                      </h4>
                      <span className="tile-cue" aria-hidden="true">
                        details →
                      </span>
                    </div>
                    <p className="tile-kind">{p.kind}</p>
                    {p.award && <p className="tile-award">{p.award}</p>}
                    <p className="tile-links">
                      <Links project={p} />
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      {/* A click on the dialog element itself is a click on the backdrop; the content fills the box. */}
      <dialog
        ref={dialog}
        className="sheet"
        aria-labelledby="sheet-title"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onClose={() => {
          setOpen(null);
          opener.current?.focus();
        }}
      >
        {open && OpenThumb && (
          <div className="sheet-inner">
            <button type="button" className="sheet-close" aria-label="Close" onClick={() => dialog.current?.close()}>
              ×
            </button>
            {open.shot ? (
              <figure className="sheet-shot">
                {/* A plain img: the screenshots are pre-sized AVIFs, and next/image would add JS to the first load. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/projects/${open.id}-${dark ? "dark" : "light"}.avif`}
                  width={open.shot.width}
                  height={open.shot.height}
                  alt={open.shot.alt}
                  decoding="async"
                />
                <figcaption>{open.shot.caption}</figcaption>
              </figure>
            ) : (
              <div className="thumb" aria-hidden="true">
                <OpenThumb active />
              </div>
            )}
            <div className="sheet-body">
              <p className="kicker">{[open.kind, open.award, open.context].filter(Boolean).join(" · ")}</p>
              <h2 id="sheet-title" className="sheet-title">
                {open.name}
              </h2>
              <p className="summary">{open.summary}</p>
              <h3 className="sheet-heading">How it works</h3>
              <p className="summary">{open.how}</p>
              <h3 className="sheet-heading">Highlights</h3>
              <ul className="highlights">
                {open.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p className="chips">
                {open.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </p>
              <p className="tile-links sheet-links">
                <Links project={open} />
              </p>
              {prevProject && nextProject && (
                <nav className="sheet-nav" aria-label="Other projects">
                  <button type="button" className="sheet-nav-btn" onClick={() => stepProject(-1)}>
                    <span aria-hidden="true">←</span> {prevProject.name}
                  </button>
                  <span className="sheet-count" aria-live="polite">
                    {openIndex + 1} / {allProjects.length}
                  </span>
                  <button type="button" className="sheet-nav-btn" onClick={() => stepProject(1)}>
                    {nextProject.name} <span aria-hidden="true">→</span>
                  </button>
                </nav>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

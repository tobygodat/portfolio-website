"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { thumbnails } from "@/components/thumbnails";
import { projectGroups, type Project } from "@/content/site";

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
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState<Project | null>(null);
  const [dark, setDark] = useState(false);
  const OpenThumb = open && thumbnails[open.id];

  function show(project: Project, button: HTMLButtonElement) {
    opener.current = button;
    flushSync(() => {
      setOpen(project);
      setDark(document.documentElement.dataset.theme === "dark");
    });
    dialog.current?.showModal();
  }

  return (
    <>
      {projectGroups.map((group) => (
        <div key={group.title} className="group">
          <h3 className="group-title">{group.title}</h3>
          <ul className="tiles">
            {group.projects.map((p) => {
              const Thumb = thumbnails[p.id];
              return (
                <li key={p.id} className="tile">
                  <div className="thumb tile-well" aria-hidden="true">
                    <Thumb />
                  </div>
                  <div className="tile-body">
                    <h4 className="tile-name">
                      <button type="button" aria-haspopup="dialog" onClick={(e) => show(p, e.currentTarget)}>
                        {p.name}
                      </button>
                    </h4>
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
                <OpenThumb />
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
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useTheme, type Theme } from "@/components/ThemeToggle";
import { education, links, projectGroups, site, type Project } from "@/content/site";
import {
  beliefs,
  navSections,
  philosophyPillars,
  provenanceExperience,
  writingEntries,
  type SectionId,
} from "./content";
import { SublimeSchematic } from "./SublimeSchematics";

const allProjects: Project[] = projectGroups.flatMap((g) => g.projects);
const catalogNumberById = new Map<Project["id"], string>(
  allProjects.map((project, index) => [project.id, String(index + 1).padStart(2, "0")]),
);

function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.links.map((item) =>
        item.href ? (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="sub-ext-link"
          >
            {item.label} <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <span key={item.label} className="sub-status-note">
            {item.label}
          </span>
        ),
      )}
    </>
  );
}

function EditionToggle({
  theme,
  onToggle,
  compact = false,
}: {
  theme: Theme;
  onToggle: () => void;
  compact?: boolean;
}) {
  const isDark = theme === "dark";
  const nextLabel = isDark ? "Archival" : "Nocturnal";

  return (
    <button
      type="button"
      className={compact ? "sub-edition-btn sub-edition-btn-compact" : "sub-edition-btn"}
      onClick={onToggle}
      aria-label={`Switch to ${nextLabel} (${isDark ? "light" : "dark"}) edition`}
    >
      <span className="sub-edition-dot" aria-hidden="true" />
      <span className="sub-edition-track">
        <span className={!isDark ? "sub-edition-active" : "sub-edition-dim"}>Archival</span>
        <span className="sub-edition-sep" aria-hidden="true">
          /
        </span>
        <span className={isDark ? "sub-edition-active" : "sub-edition-dim"}>Nocturnal</span>
      </span>
    </button>
  );
}

export function SublimeClient() {
  const theme = useTheme();
  const dark = theme === "dark";

  const [activeSection, setActiveSection] = useState<SectionId>("provenance");
  const [openWritingId, setOpenWritingId] = useState<string | null>(null);
  const [openBeliefs, setOpenBeliefs] = useState<Record<string, boolean>>({ "01": true });

  // Native <dialog> state for Project Detail Sheet
  const projectDialogRef = useRef<HTMLDialogElement>(null);
  const projectOpenerRef = useRef<HTMLButtonElement | null>(null);
  const [openProject, setOpenProject] = useState<Project | null>(null);

  // Native <dialog> state for Friedrich Plate I Lightbox
  const plateDialogRef = useRef<HTMLDialogElement>(null);
  const plateOpenerRef = useRef<HTMLButtonElement | null>(null);
  const [plateOpen, setPlateOpen] = useState(false);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode: ignore storage failures */
    }
  }

  // Track active section in left rail & mobile horizontal pill bar
  useEffect(() => {
    const elements = navSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: "-18% 0px -58% 0px",
        threshold: [0, 0.15, 0.4],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function openProjectSheet(project: Project, button: HTMLButtonElement) {
    projectOpenerRef.current = button;
    flushSync(() => {
      setOpenProject(project);
    });
    projectDialogRef.current?.showModal();
  }

  function stepProject(delta: -1 | 1) {
    setOpenProject((curr) => {
      if (!curr) return null;
      const idx = allProjects.findIndex((p) => p.id === curr.id);
      return allProjects[(idx + delta + allProjects.length) % allProjects.length];
    });
    if (projectDialogRef.current) {
      projectDialogRef.current.scrollTop = 0;
    }
  }

  function openPlateLightbox(button: HTMLButtonElement) {
    plateOpenerRef.current = button;
    flushSync(() => {
      setPlateOpen(true);
    });
    plateDialogRef.current?.showModal();
  }

  const isProjectOpen = openProject !== null;
  useEffect(() => {
    if (!isProjectOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        const delta = e.key === "ArrowLeft" ? -1 : 1;
        setOpenProject((curr) => {
          if (!curr) return null;
          const idx = allProjects.findIndex((p) => p.id === curr.id);
          return allProjects[(idx + delta + allProjects.length) % allProjects.length];
        });
        if (projectDialogRef.current) {
          projectDialogRef.current.scrollTop = 0;
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isProjectOpen]);

  const openIndex = openProject ? allProjects.findIndex((p) => p.id === openProject.id) : -1;
  const prevProject =
    openIndex >= 0 ? allProjects[(openIndex - 1 + allProjects.length) % allProjects.length] : null;
  const nextProject = openIndex >= 0 ? allProjects[(openIndex + 1) % allProjects.length] : null;

  function toggleBelief(num: string) {
    setOpenBeliefs((prev) => ({ ...prev, [num]: !prev[num] }));
  }

  return (
    <div className="sub-shell">
      {/* Mobile-only top rubric + sticky horizontal pill index (< 900px) */}
      <header className="sub-mobile-top">
        <div className="sub-mobile-bar">
          <Link href="/mockups" className="sub-back-link">
            <span aria-hidden="true">←</span> Mockup Index
          </Link>
          <EditionToggle theme={theme} onToggle={toggleTheme} compact />
        </div>
      </header>

      <nav className="sub-mobile-pills" aria-label="Section index mobile">
        <ul className="sub-pill-list">
          {navSections.map((section) => {
            const active = activeSection === section.id;
            return (
              <li key={section.id} className="sub-pill-item">
                <a
                  href={`#${section.id}`}
                  className={active ? "sub-pill-link sub-pill-link-active" : "sub-pill-link"}
                  aria-current={active ? "location" : undefined}
                  onClick={() => setActiveSection(section.id)}
                >
                  <span className="sub-pill-num">{section.num}</span>
                  <span>{section.shortLabel}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="sub-layout">
        {/* Desktop Floating Left-Sidebar Rail (>= 900px) */}
        <aside className="sub-rail">
          <div className="sub-rail-inner">
            <div className="sub-rail-top">
              <p className="sub-folio-code">EDITION I · MMXXVI</p>
              <Link href="/mockups" className="sub-back-link">
                <span aria-hidden="true">←</span> Mockup Index
              </Link>
            </div>

            <nav className="sub-rail-nav" aria-label="Section index">
              <p className="sub-rail-heading">CONTENTS</p>
              <ol className="sub-rail-list">
                {navSections.map((section) => {
                  const active = activeSection === section.id;
                  return (
                    <li key={section.id} className="sub-rail-item">
                      <a
                        href={`#${section.id}`}
                        className={active ? "sub-rail-link sub-rail-link-active" : "sub-rail-link"}
                        aria-current={active ? "location" : undefined}
                        onClick={() => setActiveSection(section.id)}
                      >
                        <span className="sub-rail-num">{section.num}</span>
                        <span className="sub-rail-sep" aria-hidden="true">
                          ·
                        </span>
                        <span className="sub-rail-label">{section.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>

            <div className="sub-rail-controls">
              <p className="sub-rail-heading">PAPER EDITION</p>
              <EditionToggle theme={theme} onToggle={toggleTheme} />
            </div>

            <div className="sub-rail-links">
              <p className="sub-rail-heading">CORRESPONDENCE</p>
              <ul className="sub-rail-ext">
                {links.map((l) => {
                  const outside = !l.href.startsWith("mailto:");
                  return (
                    <li key={l.kind}>
                      <a
                        href={l.href}
                        target={outside ? "_blank" : undefined}
                        rel={outside ? "noreferrer" : undefined}
                      >
                        <span>{l.label}</span>
                        <span aria-hidden="true">{outside ? "↗" : "→"}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <p className="sub-rail-coords" aria-label="Coordinates">
              33.7756° N · ATL
              <br />
              38.6270° N · STL
            </p>
          </div>
        </aside>

        {/* Main Editorial Column */}
        <main className="sub-main">
          {/* 01 · PROVENANCE */}
          <section id="provenance" className="sub-section sub-hero" aria-labelledby="sub-name">
            <div className="sub-rubric-row">
              <span className="sub-rubric-index">01 · PROVENANCE</span>
              <span className="sub-rubric-rule" aria-hidden="true" />
              <span className="sub-rubric-meta">DER WANDERER EDITION</span>
            </div>

            <div className="sub-hero-grid">
              <div className="sub-hero-copy">
                <h1 id="sub-name" className="sub-title">
                  {site.name}
                </h1>
                <p className="sub-headline">{site.headline}</p>
                <p className="sub-place">{site.place}</p>

                <blockquote className="sub-focus-quote">
                  <p className="sub-focus-text">{site.focus}</p>
                </blockquote>

                <div className="sub-hero-links" aria-label="Primary links">
                  {links.map((l) => {
                    const outside = !l.href.startsWith("mailto:");
                    return (
                      <a
                        key={l.kind}
                        href={l.href}
                        target={outside ? "_blank" : undefined}
                        rel={outside ? "noreferrer" : undefined}
                        className={l.kind === "mail" ? "sub-link-btn sub-link-btn-primary" : "sub-link-btn"}
                      >
                        {l.label}
                        <span aria-hidden="true">{outside ? " ↗" : " →"}</span>
                      </a>
                    );
                  })}
                </div>

                <dl className="sub-provenance-strip" aria-label="Quick credentials">
                  <div className="sub-prov-item">
                    <dt>Study</dt>
                    <dd>Georgia Tech · B.S. Math &amp; Computing (4.0 GPA, May 2028)</dd>
                  </div>
                  <div className="sub-prov-item">
                    <dt>Engineering</dt>
                    <dd>World Wide Technology · Tech Healthcare Consulting · SiliconJackets (RV32I)</dd>
                  </div>
                </dl>
              </div>

              <figure className="sub-plate-figure">
                <div className="sub-plate-frame">
                  <div className="sub-plate-mat">
                    <div className="sub-plate-window">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/mockups/sublime/wanderer-1280.jpg"
                        width={1280}
                        height={1639}
                        alt="Caspar David Friedrich, Wanderer above the Sea of Fog, c. 1818. A solitary figure seen from behind on a dark crag overlooking a vast valley veiled in mist and mountain peaks."
                        decoding="async"
                        className="sub-plate-img"
                      />
                    </div>
                  </div>
                </div>
                <figcaption className="sub-plate-caption">
                  <span className="sub-plate-caption-text">
                    <strong>Plate I</strong> · Caspar David Friedrich,{" "}
                    <em>Der Wanderer über dem Nebelmeer</em>, c. 1818 · Hamburger Kunsthalle
                  </span>
                  <button
                    type="button"
                    className="sub-inspect-btn"
                    aria-haspopup="dialog"
                    onClick={(e) => openPlateLightbox(e.currentTarget)}
                  >
                    Inspect Plate <span aria-hidden="true">↗</span>
                  </button>
                </figcaption>
              </figure>
            </div>
          </section>

          {/* 02 · SELECTED WORK */}
          <section id="work" className="sub-section" aria-labelledby="sub-work-heading">
            <div className="sub-rubric-row">
              <span className="sub-rubric-index">02 · SELECTED WORK</span>
              <span className="sub-rubric-rule" aria-hidden="true" />
              <span className="sub-rubric-meta">SIX CATALOGUED WORKS</span>
            </div>

            <div className="sub-section-intro">
              <h2 id="sub-work-heading" className="sub-h2">
                Instruments, systems &amp; software
              </h2>
              <p className="sub-lead">
                Developer tools, native desktop software, and production systems built end to end. Select any catalog
                entry to inspect its architecture, screenshots, and engineering notes.
              </p>
            </div>

            <div className="sub-groups">
              {projectGroups.map((group) => (
                <div key={group.title} className="sub-group">
                  <div className="sub-group-head">
                    <h3 className="sub-group-title">{group.title}</h3>
                    <span className="sub-group-count">
                      {group.projects.length} {group.projects.length === 1 ? "work" : "works"}
                    </span>
                  </div>

                  <ul className="sub-grid">
                    {group.projects.map((project) => {
                      const catNum = catalogNumberById.get(project.id) ?? "00";
                      const isWideShot = project.id === "stilltype";
                      return (
                        <li key={project.id} className="sub-card">
                          <div className="sub-card-visual">
                            {project.shot ? (
                              <div className={isWideShot ? "sub-card-mat sub-card-mat-contain" : "sub-card-mat"}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={`/projects/${project.id}-${dark ? "dark" : "light"}.avif`}
                                  width={project.shot.width}
                                  height={project.shot.height}
                                  alt={project.shot.alt}
                                  decoding="async"
                                  className={isWideShot ? "sub-card-shot sub-card-shot-contain" : "sub-card-shot"}
                                />
                              </div>
                            ) : (
                              <SublimeSchematic id={project.id as "slsg-id" | "vidarpm"} compact />
                            )}
                          </div>

                          <div className="sub-card-body">
                            <div className="sub-card-meta-row">
                              <span className="sub-cat-no">CAT. {catNum}</span>
                              <span className="sub-cat-date">{project.context}</span>
                            </div>

                            <div className="sub-card-title-row">
                              <h4 className="sub-card-title">
                                <button
                                  type="button"
                                  className="sub-card-trigger"
                                  aria-haspopup="dialog"
                                  onClick={(e) => openProjectSheet(project, e.currentTarget)}
                                >
                                  {project.name}
                                </button>
                              </h4>
                              <span className="sub-card-cue" aria-hidden="true">
                                Inspect →
                              </span>
                            </div>

                            <p className="sub-card-kind">{project.kind}</p>

                            {project.award && <p className="sub-card-award">{project.award}</p>}

                            <p className="sub-card-stack">
                              {project.stack.slice(0, 4).join(" · ")}
                              {project.stack.length > 4 ? ` · +${project.stack.length - 4}` : ""}
                            </p>

                            <div className="sub-card-links">
                              <ProjectLinks project={project} />
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 03 · ESSAYS & NOTES */}
          <section id="writing" className="sub-section" aria-labelledby="sub-writing-heading">
            <div className="sub-rubric-row">
              <span className="sub-rubric-index">03 · ESSAYS &amp; NOTES</span>
              <span className="sub-rubric-rule" aria-hidden="true" />
              <span className="sub-rubric-meta">WORKING MANUSCRIPTS</span>
            </div>

            <div className="sub-section-intro">
              <h2 id="sub-writing-heading" className="sub-h2">
                Research notes &amp; literature syntheses
              </h2>
              <p className="sub-lead">
                Four pieces in active revision on evidence-based mastery, mechanistic interpretability, looped
                representation decoding, and human–AI coevolution. Unpublished bodies are marked{" "}
                <span className="sub-inline-tag">[Draft / Sample]</span> and open inline excerpts below.
              </p>
            </div>

            <ol className="sub-writing-list">
              {writingEntries.map((entry) => {
                const expanded = openWritingId === entry.id;
                const panelId = `sub-writing-panel-${entry.id}`;
                return (
                  <li
                    key={entry.id}
                    className={expanded ? "sub-writing-item sub-writing-item-open" : "sub-writing-item"}
                  >
                    <div className="sub-writing-head">
                      <div className="sub-writing-meta">
                        <span className="sub-cat-no">{entry.catalogNo}</span>
                        <span className="sub-writing-date">{entry.dateMeta}</span>
                        <span className="sub-draft-badge">{entry.statusTag}</span>
                      </div>

                      <h3 className="sub-writing-title">
                        <button
                          type="button"
                          className="sub-writing-trigger"
                          aria-expanded={expanded}
                          aria-controls={panelId}
                          onClick={() => setOpenWritingId(expanded ? null : entry.id)}
                        >
                          <span>{entry.title}</span>
                          <span className="sub-writing-toggle" aria-hidden="true">
                            {expanded ? "Close excerpt −" : "Read sample +"}
                          </span>
                        </button>
                      </h3>

                      <p className="sub-writing-abstract">{entry.abstract}</p>
                    </div>

                    {expanded && (
                      <div id={panelId} className="sub-writing-drawer">
                        <div className="sub-drawer-bar">
                          <span className="sub-drawer-rubric">
                            SAMPLE EXCERPT · {entry.statusTag} · {entry.readTime}
                          </span>
                        </div>
                        <div className="sub-drawer-grid">
                          <div className="sub-drawer-prose">
                            <h4 className="sub-drawer-heading">{entry.sampleHeading}</h4>
                            {entry.sampleParagraphs.map((para) => (
                              <p key={para} className="sub-drawer-p">
                                {para}
                              </p>
                            ))}
                          </div>
                          <aside className="sub-drawer-margin">
                            <p className="sub-margin-label">MARGINALIA</p>
                            <p className="sub-margin-note">{entry.marginNote}</p>
                            <p className="sub-margin-label sub-margin-label-spaced">SECTION OUTLINE</p>
                            <ul className="sub-margin-outline">
                              {entry.outline.map((point) => (
                                <li key={point}>{point}</li>
                              ))}
                            </ul>
                          </aside>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>

          {/* 04 · PHILOSOPHY */}
          <section id="philosophy" className="sub-section" aria-labelledby="sub-philosophy-heading">
            <div className="sub-rubric-row">
              <span className="sub-rubric-index">04 · PHILOSOPHY</span>
              <span className="sub-rubric-rule" aria-hidden="true" />
              <span className="sub-rubric-meta">SUBLIME · GEIST · EUDAIMONIA</span>
            </div>

            {/* Panoramic Divider Plate: The Monk by the Sea */}
            <figure className="sub-panoramic-plate">
              <div className="sub-panoramic-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mockups/sublime/monk-by-the-sea.jpg"
                  width={1920}
                  height={1221}
                  alt="Caspar David Friedrich, The Monk by the Sea, 1808-1810. A solitary dark figure stands on a pale dune facing an expanse of dark sea and luminous overcast sky."
                  decoding="async"
                  className="sub-panoramic-img"
                />
              </div>
              <figcaption className="sub-panoramic-caption">
                <strong>Plate II</strong> · Caspar David Friedrich, <em>Der Mönch am Meer</em>, 1808–10 · Alte
                Nationalgalerie, Berlin
              </figcaption>
            </figure>

            <div className="sub-section-intro">
              <h2 id="sub-philosophy-heading" className="sub-h2">
                Standing before vast systems without looking away
              </h2>
              <p className="sub-lead">
                Why a mathematics and computing student reads nineteenth-century German philosophy alongside
                mechanistic interpretability papers: the questions raised by frontier AI are not merely optimization
                puzzles—they are tests of epistemic humility, honesty, and what kind of future we think humans deserve.
              </p>
            </div>

            <div className="sub-pillars">
              {philosophyPillars.map((pillar) => (
                <article key={pillar.numeral} className="sub-pillar">
                  <div className="sub-pillar-head">
                    <span className="sub-pillar-num">{pillar.numeral}.</span>
                    <div>
                      <h3 className="sub-pillar-thinker">{pillar.thinker}</h3>
                      <p className="sub-pillar-concept">{pillar.concept}</p>
                    </div>
                  </div>
                  <p className="sub-pillar-term">{pillar.germanOrGreek}</p>
                  <p className="sub-pillar-body">{pillar.body}</p>
                  <p className="sub-pillar-link">{pillar.aiConnection}</p>
                </article>
              ))}
            </div>

            {/* Interactive "Things I Believe" Aphorisms / Theses */}
            <div className="sub-beliefs" aria-labelledby="sub-beliefs-heading">
              <div className="sub-beliefs-head">
                <h3 id="sub-beliefs-heading" className="sub-h3">
                  Things I Believe
                </h3>
                <p className="sub-beliefs-hint">Select any thesis to read the note behind it.</p>
              </div>

              <ol className="sub-belief-list">
                {beliefs.map((thesis) => {
                  const isOpen = Boolean(openBeliefs[thesis.num]);
                  const bodyId = `sub-belief-${thesis.num}`;
                  return (
                    <li
                      key={thesis.num}
                      className={isOpen ? "sub-belief-item sub-belief-item-open" : "sub-belief-item"}
                    >
                      <button
                        type="button"
                        className="sub-belief-trigger"
                        aria-expanded={isOpen}
                        aria-controls={bodyId}
                        onClick={() => toggleBelief(thesis.num)}
                      >
                        <span className="sub-belief-num">{thesis.num}</span>
                        <span className="sub-belief-statement">{thesis.statement}</span>
                        <span className="sub-belief-glyph" aria-hidden="true">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                      {isOpen && (
                        <div id={bodyId} className="sub-belief-reflection">
                          <p>{thesis.reflection}</p>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>

          {/* 05 · EXPERIENCE & COLOPHON */}
          <section id="colophon" className="sub-section sub-colophon-section" aria-labelledby="sub-vita-heading">
            <div className="sub-rubric-row">
              <span className="sub-rubric-index">05 · EXPERIENCE &amp; COLOPHON</span>
              <span className="sub-rubric-rule" aria-hidden="true" />
              <span className="sub-rubric-meta">CURRICULUM VITAE</span>
            </div>

            <div className="sub-vita-grid">
              <div className="sub-vita-col">
                <h2 id="sub-vita-heading" className="sub-h2">
                  Experience
                </h2>
                <div className="sub-vita-entries">
                  {provenanceExperience.map((item) => (
                    <article key={item.org} className="sub-vita-entry">
                      <h3 className="sub-vita-org">
                        {item.href ? (
                          <a href={item.href} target="_blank" rel="noreferrer">
                            {item.org} <span aria-hidden="true">↗</span>
                          </a>
                        ) : (
                          item.org
                        )}
                      </h3>
                      {item.positions.map((pos) => (
                        <div key={`${pos.role}-${pos.dates}`} className="sub-vita-role-row">
                          <span className="sub-vita-role">
                            {pos.role} · {pos.location}
                          </span>
                          <span className="sub-vita-dates">
                            {pos.current && <span className="sub-live-dot" aria-hidden="true" />}
                            {pos.dates}
                          </span>
                        </div>
                      ))}
                      <p className="sub-vita-summary">{item.summary}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="sub-vita-col">
                <h2 className="sub-h2">Education</h2>
                <article className="sub-vita-entry sub-edu-card">
                  <h3 className="sub-vita-org">
                    <a href={education.href} target="_blank" rel="noreferrer">
                      {education.school} <span aria-hidden="true">↗</span>
                    </a>
                  </h3>
                  <div className="sub-vita-role-row">
                    <span className="sub-vita-role">{education.degree}</span>
                    <span className="sub-vita-dates">{education.dates}</span>
                  </div>
                  <p className="sub-edu-gpa">
                    {education.detail} · {education.location}
                  </p>
                  <p className="sub-edu-label">SELECTED COURSEWORK</p>
                  <ul className="sub-coursework-list">
                    {education.coursework.map((course) => (
                      <li key={course}>{course}</li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>

            <footer className="sub-footer">
              <div className="sub-footer-left">
                <p className="sub-colophon-note">
                  Set in <em>Newsreader</em>, Plus Jakarta Sans, and IBM Plex Mono · Edition I: Der Wanderer · Updated{" "}
                  {site.updated}
                </p>
                <div className="sub-footer-links">
                  <Link href="/mockups" className="sub-back-link">
                    <span aria-hidden="true">←</span> Mockup Index
                  </Link>
                  <span className="sub-footer-sep" aria-hidden="true">
                    ·
                  </span>
                  {links.map((l) => {
                    const outside = !l.href.startsWith("mailto:");
                    return (
                      <a
                        key={l.kind}
                        href={l.href}
                        target={outside ? "_blank" : undefined}
                        rel={outside ? "noreferrer" : undefined}
                      >
                        {l.label}
                      </a>
                    );
                  })}
                </div>
              </div>
              <a href="#sub-top" className="sub-top-link">
                Back to top <span aria-hidden="true">↑</span>
              </a>
            </footer>
          </section>
        </main>
      </div>

      {/* Native <dialog> — Project Detail Sheet */}
      <dialog
        ref={projectDialogRef}
        className="sub-dialog"
        aria-labelledby="sub-dialog-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            projectDialogRef.current?.close();
          }
        }}
        onClose={() => {
          setOpenProject(null);
          projectOpenerRef.current?.focus();
        }}
      >
        {openProject && (
          <div className="sub-dialog-inner">
            <div className="sub-dialog-topbar">
              <span className="sub-dialog-kicker">
                CATALOG NO. {String(openIndex + 1).padStart(2, "0")} OF {String(allProjects.length).padStart(2, "0")} ·{" "}
                {openProject.context.toUpperCase()}
              </span>
              <button
                type="button"
                className="sub-dialog-close"
                aria-label="Close"
                onClick={() => projectDialogRef.current?.close()}
              >
                ×
              </button>
            </div>

            <div className="sub-dialog-media">
              {openProject.shot ? (
                <figure className="sub-dialog-figure">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/projects/${openProject.id}-${dark ? "dark" : "light"}.avif`}
                    width={openProject.shot.width}
                    height={openProject.shot.height}
                    alt={openProject.shot.alt}
                    decoding="async"
                    className="sub-dialog-img"
                  />
                  <figcaption className="sub-dialog-figcaption">{openProject.shot.caption}</figcaption>
                </figure>
              ) : (
                <SublimeSchematic id={openProject.id as "slsg-id" | "vidarpm"} />
              )}
            </div>

            <div className="sub-dialog-body">
              <p className="sub-dialog-sub">
                {[openProject.kind, openProject.award].filter(Boolean).join(" · ")}
              </p>
              <h2 id="sub-dialog-title" className="sub-dialog-title">
                {openProject.name}
              </h2>

              <p className="sub-dialog-prose">{openProject.summary}</p>

              <h3 className="sub-dialog-h3">How it works</h3>
              <p className="sub-dialog-prose">{openProject.how}</p>

              <h3 className="sub-dialog-h3">Highlights</h3>
              <ul className="sub-dialog-highlights">
                {openProject.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="sub-dialog-stack" aria-label="Technology stack">
                {openProject.stack.map((tech) => (
                  <span key={tech} className="sub-stack-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="sub-dialog-links">
                <ProjectLinks project={openProject} />
              </div>

              {prevProject && nextProject && (
                <nav className="sub-dialog-nav" aria-label="Other catalogued projects">
                  <button
                    type="button"
                    className="sub-dialog-nav-btn"
                    onClick={() => stepProject(-1)}
                  >
                    <span aria-hidden="true">←</span> {prevProject.name}
                  </button>
                  <span className="sub-dialog-count" aria-live="polite">
                    {openIndex + 1} / {allProjects.length}
                  </span>
                  <button
                    type="button"
                    className="sub-dialog-nav-btn"
                    onClick={() => stepProject(1)}
                  >
                    {nextProject.name} <span aria-hidden="true">→</span>
                  </button>
                </nav>
              )}
            </div>
          </div>
        )}
      </dialog>

      {/* Native <dialog> — Plate I Lightbox (Wanderer above the Sea of Fog) */}
      <dialog
        ref={plateDialogRef}
        className="sub-dialog sub-dialog-plate"
        aria-labelledby="sub-plate-dialog-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            plateDialogRef.current?.close();
          }
        }}
        onClose={() => {
          setPlateOpen(false);
          plateOpenerRef.current?.focus();
        }}
      >
        {plateOpen && (
          <div className="sub-dialog-inner">
            <div className="sub-dialog-topbar">
              <span className="sub-dialog-kicker">PLATE I · PUBLIC DOMAIN ARCHIVE</span>
              <button
                type="button"
                className="sub-dialog-close"
                aria-label="Close"
                onClick={() => plateDialogRef.current?.close()}
              >
                ×
              </button>
            </div>
            <div className="sub-plate-modal-body">
              <div className="sub-plate-modal-img-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mockups/sublime/wanderer-1920.jpg"
                  width={1920}
                  height={2459}
                  alt="High-resolution archival plate of Caspar David Friedrich's Wanderer above the Sea of Fog (c. 1818), oil on canvas."
                  decoding="async"
                  className="sub-plate-modal-img"
                />
              </div>
              <div className="sub-plate-modal-meta">
                <h2 id="sub-plate-dialog-title" className="sub-dialog-title">
                  Der Wanderer über dem Nebelmeer
                </h2>
                <p className="sub-plate-modal-sub">
                  Caspar David Friedrich, c. 1818 · Oil on canvas, 94.8 × 74.8 cm · Hamburger Kunsthalle
                </p>
                <p className="sub-dialog-prose">
                  Friedrich&apos;s <em>Rückenfigur</em> stands squarely at the edge of an immense, cloud-veiled terrain
                  — neither turning away from the scale of what lies ahead nor pretending the fog is already clear. It
                  captures the exact posture required in AI safety and mechanistic interpretability: looking steadily
                  into opaque systems until their underlying ridges become legible.
                </p>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

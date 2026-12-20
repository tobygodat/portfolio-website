"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useTheme, type Theme } from "@/components/ThemeToggle";
import { education, experience, links, projectGroups, site, type Project } from "@/content/site";
import { AttributionCircuit } from "./AttributionCircuit";
import { CotFaithfulnessFigure } from "./CotFaithfulnessFigure";
import { ProjectSchematic } from "./ProjectSchematics";
import {
  BELIEF_THESES,
  HARDWARE_PROVENANCE,
  MONOGRAPH_SECTIONS,
  PHILOSOPHY_PILLARS,
  PROJECT_MONOGRAPH_META,
  RESEARCH_NOTES,
  type CircuitTarget,
  type MonographSectionId,
  type ResearchNote,
} from "./data";

const ALL_PROJECTS: Project[] = projectGroups.flatMap((g) => g.projects);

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
            className="cir-project-ext-link"
          >
            {item.label} ↗
          </a>
        ) : (
          <span key={item.label} className="cir-project-plain-status">
            {item.label}
          </span>
        ),
      )}
    </>
  );
}

export function CircuitsMonograph({ fontClassName }: { fontClassName: string }) {
  const theme = useTheme();
  const dark = theme === "dark";
  const nextTheme: Theme = dark ? "light" : "dark";

  const [activeSection, setActiveSection] = useState<MonographSectionId>("sec-abstract");
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // Native <dialog> project inspection state
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const [openProject, setOpenProject] = useState<Project | null>(null);

  // Interactive expandable Writing notes & Philosophy theses
  const [expandedNotes, setExpandedNotes] = useState<Record<ResearchNote["id"], boolean>>({
    "mastery-review": false,
    "mech-interp-cot": true,
    "looped-lens": false,
    coevolution: false,
  });

  const [expandedTheses, setExpandedTheses] = useState<Record<string, boolean>>({
    "Thesis 01": true,
    "Thesis 02": true,
  });

  function toggleTheme() {
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {
      /* private mode: keep session-only theme */
    }
  }

  function smoothJump(elementId: string) {
    const el = document.getElementById(elementId);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }

  function openProjectDialog(project: Project, triggerEl?: HTMLButtonElement | null) {
    openerRef.current = triggerEl ?? null;
    flushSync(() => {
      setOpenProject(project);
    });
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
    if (dialogRef.current) {
      dialogRef.current.scrollTop = 0;
    }
  }

  function stepProject(delta: -1 | 1) {
    setOpenProject((curr) => {
      if (!curr) return null;
      const idx = ALL_PROJECTS.findIndex((p) => p.id === curr.id);
      return ALL_PROJECTS[(idx + delta + ALL_PROJECTS.length) % ALL_PROJECTS.length];
    });
    if (dialogRef.current) dialogRef.current.scrollTop = 0;
  }

  function handleCircuitTarget(target: CircuitTarget, triggerEl?: HTMLButtonElement | null) {
    if (target.type === "project") {
      const proj = ALL_PROJECTS.find((p) => p.id === target.projectId);
      if (proj) openProjectDialog(proj, triggerEl);
      return;
    }
    if (target.type === "note") {
      setExpandedNotes((prev) => ({ ...prev, [target.noteId]: true }));
      smoothJump(`note-${target.noteId}`);
      return;
    }
    smoothJump(target.anchorId);
  }

  // Track active section with IntersectionObserver + live scroll progress bar
  useEffect(() => {
    const sectionEls = MONOGRAPH_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as MonographSectionId);
        }
      },
      {
        rootMargin: "-14% 0px -64% 0px",
        threshold: [0, 0.15, 0.5],
      },
    );

    for (const el of sectionEls) observer.observe(el);

    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(1, scrollTop / maxScroll));
      setScrollProgress(pct);

      if (scrollTop < 120) {
        setActiveSection("sec-abstract");
      } else if (scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 40) {
        setActiveSection("sec-epistemology");
      }
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Arrow-key stepping while project dialog is open
  const isDialogOpen = openProject !== null;
  useEffect(() => {
    if (!isDialogOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        const delta = e.key === "ArrowLeft" ? -1 : 1;
        setOpenProject((curr) => {
          if (!curr) return null;
          const idx = ALL_PROJECTS.findIndex((p) => p.id === curr.id);
          return ALL_PROJECTS[(idx + delta + ALL_PROJECTS.length) % ALL_PROJECTS.length];
        });
        if (dialogRef.current) dialogRef.current.scrollTop = 0;
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDialogOpen]);

  const openIndex = openProject ? ALL_PROJECTS.findIndex((p) => p.id === openProject.id) : -1;
  const prevProject =
    openIndex >= 0 ? ALL_PROJECTS[(openIndex - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length] : null;
  const nextProject =
    openIndex >= 0 ? ALL_PROJECTS[(openIndex + 1) % ALL_PROJECTS.length] : null;

  const allThesesOpen = BELIEF_THESES.every((t) => expandedTheses[t.num]);
  const progressPct = Math.round(scrollProgress * 100);

  return (
    <div id="top" data-mockup-bleed="" className={`cir-root ${fontClassName}`}>
      {/* Top editorial publication bar */}
      <header className="cir-topbar">
        <div className="cir-topbar-inner">
          <div className="cir-topbar-left">
            <Link href="/mockups" className="cir-back-link">
              ← All Mockups
            </Link>
            <span className="cir-pub-stamp" aria-hidden="true">
              CIRCUITS MONOGRAPH · NO. 02
            </span>
          </div>

          <div className="cir-topbar-right">
            <nav aria-label="External profiles" className="cir-topbar-links">
              {links.map((l) => {
                const external = !l.href.startsWith("mailto:");
                return (
                  <a
                    key={l.kind}
                    href={l.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                  >
                    {l.label}
                  </a>
                );
              })}
            </nav>
            <button
              type="button"
              className="cir-theme-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${nextTheme} theme`}
            >
              <span className="cir-theme-dot" aria-hidden="true" />
              <span>{dark ? "Light" : "Dark"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile (<900px) sticky horizontal pill index with live scroll progress */}
      <nav aria-label="Monograph sections" className="cir-mobile-toc">
        <div className="cir-mobile-toc-track">
          {MONOGRAPH_SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`cir-mobile-pill${isActive ? " is-active" : ""}`}
                onClick={(e) => {
                  e.preventDefault();
                  smoothJump(sec.id);
                }}
              >
                {sec.shortLabel}
              </a>
            );
          })}
        </div>
        <div className="cir-mobile-progress" aria-hidden="true">
          <div className="cir-mobile-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </nav>

      {/* 3-Column Distill / Transformer-Circuits Monograph Shell */}
      <div className="cir-shell">
        {/* Desktop (>=900px) floating left rail TOC */}
        <aside className="cir-rail-col">
          <nav aria-label="Monograph contents" className="cir-toc">
            <div className="cir-toc-head">
              <span className="cir-toc-eyebrow">Contents</span>
              <span className="cir-toc-pct" aria-live="off">
                {progressPct}%
              </span>
            </div>

            <div className="cir-toc-progress" aria-hidden="true">
              <div className="cir-toc-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>

            <ol className="cir-toc-list">
              {MONOGRAPH_SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`cir-toc-link${isActive ? " is-active" : ""}`}
                      onClick={(e) => {
                        e.preventDefault();
                        smoothJump(sec.id);
                      }}
                    >
                      <span className="cir-toc-num">{sec.num}</span>
                      <span className="cir-toc-text">{sec.label}</span>
                    </a>
                  </li>
                );
              })}
            </ol>

            <div className="cir-toc-figs">
              <span className="cir-toc-eyebrow">Figures</span>
              <div className="cir-toc-fig-links">
                <a
                  href="#fig-1"
                  onClick={(e) => {
                    e.preventDefault();
                    smoothJump("fig-1");
                  }}
                >
                  Fig. 1 · Attribution
                </a>
                <a
                  href="#fig-2"
                  onClick={(e) => {
                    e.preventDefault();
                    smoothJump("fig-2");
                  }}
                >
                  Fig. 2 · CoT Regimes
                </a>
                <a
                  href="#fig-3"
                  onClick={(e) => {
                    e.preventDefault();
                    smoothJump("fig-3");
                  }}
                >
                  Fig. 3 · Sea of Ice
                </a>
              </div>
            </div>
          </nav>
        </aside>

        {/* Main Monograph Article */}
        <main className="cir-article">
          {/* §1 ABSTRACT & PROVENANCE */}
          <section id="sec-abstract" className="cir-section" aria-labelledby="monograph-title">
            <div className="cir-prose-row">
              <div className="cir-prose">
                <p className="cir-kicker">
                  <span>§1 · RESEARCH MONOGRAPH &amp; PROVENANCE</span>
                  <span className="cir-kicker-sep" aria-hidden="true">
                    ·
                  </span>
                  <span>UPDATED {site.updated.toUpperCase()}</span>
                </p>

                <h1 id="monograph-title" className="cir-h1">
                  {site.name}
                </h1>

                <p className="cir-subtitle">{site.headline}</p>

                <div className="cir-chip-row" aria-label="Active research and systems features">
                  <span className="cir-place-badge">{site.place}</span>
                  <span className="cir-feature-chip">f/4096:cot-faithfulness</span>
                  <span className="cir-feature-chip">f/3072:looped-lens</span>
                  <span className="cir-feature-chip">f/1024:rust-gpui</span>
                </div>

                {/* Distill-style structured metadata table */}
                <dl className="cir-meta-table">
                  <div className="cir-meta-item">
                    <dt>Affiliation</dt>
                    <dd>{site.headline}</dd>
                  </div>
                  <div className="cir-meta-item">
                    <dt>Coordinates</dt>
                    <dd>{site.place}</dd>
                  </div>
                  <div className="cir-meta-item">
                    <dt>Academic</dt>
                    <dd>
                      {education.degree} · {education.detail} · {education.dates}
                    </dd>
                  </div>
                  <div className="cir-meta-item">
                    <dt>Hardware &amp; Systems</dt>
                    <dd>WWT · Tech HC @ GT (Co-founder &amp; VP) · SiliconJackets RV32I</dd>
                  </div>
                  <div className="cir-meta-item cir-meta-item-wide">
                    <dt>Correspondence</dt>
                    <dd className="cir-meta-links">
                      {links.map((l) => {
                        const external = !l.href.startsWith("mailto:");
                        return (
                          <a
                            key={l.kind}
                            href={l.href}
                            target={external ? "_blank" : undefined}
                            rel={external ? "noreferrer" : undefined}
                          >
                            {l.label}
                            {external ? " ↗" : ""}
                          </a>
                        );
                      })}
                    </dd>
                  </div>
                </dl>

                {/* Verbatim AI-Safety Statement */}
                <div className="cir-abstract-box">
                  <span className="cir-abstract-label">Abstract · Research Focus (Verbatim)</span>
                  <p className="cir-focus-verbatim">{site.focus}</p>
                </div>
              </div>

              <aside className="cir-sidenote" aria-label="Margin note 1">
                <span className="cir-note-num">[1]</span>
                <p>
                  This portfolio is formatted as a mechanistic research monograph: every software
                  artifact, benchmark, and philosophical premise is treated as an inspectable node
                  rather than an opaque credential.
                </p>
              </aside>
            </div>

            {/* Structured Provenance: Work, Hardware & School */}
            <div className="cir-prose-row cir-provenance-row">
              <div className="cir-provenance-grid">
                <div id="provenance-work" className="cir-prov-card">
                  <h2 className="cir-prov-heading">Experience</h2>
                  <div className="cir-prov-entries">
                    {experience.map((role) => (
                      <div key={role.org} className="cir-prov-entry">
                        <div className="cir-prov-org">
                          {role.href ? (
                            <a href={role.href} target="_blank" rel="noreferrer">
                              {role.org} ↗
                            </a>
                          ) : (
                            <span>{role.org}</span>
                          )}
                        </div>
                        {role.positions.map((pos) => (
                          <div key={pos.role + pos.dates} className="cir-prov-pos">
                            <span>{pos.role}</span>
                            <span className="cir-prov-dates">
                              {pos.dates} · {pos.location}
                            </span>
                          </div>
                        ))}
                      </div>
                    ))}
                    <div id="provenance-hardware" className="cir-prov-entry">
                      <div className="cir-prov-org">
                        <span>{HARDWARE_PROVENANCE.org}</span>
                      </div>
                      <div className="cir-prov-pos">
                        <span>{HARDWARE_PROVENANCE.role}</span>
                        <span className="cir-prov-dates">
                          {HARDWARE_PROVENANCE.dates} · {HARDWARE_PROVENANCE.location}
                        </span>
                      </div>
                      <p className="cir-prov-note">{HARDWARE_PROVENANCE.detail}</p>
                    </div>
                  </div>
                </div>

                <div id="provenance-school" className="cir-prov-card">
                  <h2 className="cir-prov-heading">Education</h2>
                  <div className="cir-prov-entries">
                    <div className="cir-prov-entry">
                      <div className="cir-prov-org">
                        <a href={education.href} target="_blank" rel="noreferrer">
                          {education.school} ↗
                        </a>
                      </div>
                      <div className="cir-prov-pos">
                        <span>
                          {education.degree} · <strong>{education.detail}</strong>
                        </span>
                        <span className="cir-prov-dates">
                          {education.dates} · {education.location}
                        </span>
                      </div>
                      <div className="cir-course-list" aria-label="Relevant coursework">
                        {education.coursework.map((course) => (
                          <span key={course} className="cir-feature-chip">
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* §2 ATTRIBUTION CIRCUIT */}
          <section id="sec-circuit" className="cir-section" aria-labelledby="heading-circuit">
            <div className="cir-prose-row">
              <div className="cir-prose">
                <h2 id="heading-circuit" className="cir-h2">
                  <span className="cir-sec-num">§2</span> Mechanistic Attribution Circuit
                </h2>
                <p className="cir-p">
                  A chronological list of roles hides causal structure. The graph in{" "}
                  <strong>Fig. 1</strong> maps how low-level deterministic substrates—RISC-V RTL
                  decoding, production latency debugging, and linear algebra—propagate upward into
                  native agent tooling, empirical interpretability loops, and explicit philosophical
                  commitments.
                </p>
              </div>
              <aside className="cir-sidenote" aria-label="Margin note 2">
                <span className="cir-note-num">[2]</span>
                <p>
                  Notation borrows from <code>transformer-circuits.pub</code>: each node carries a
                  dictionary index (e.g. <code>f/4096:cot-faithfulness</code>) and weighted edges
                  distinguish excitatory transfer (Clay), structural coupling (Sky), and empirical
                  constraints (Olive).
                </p>
              </aside>
            </div>

            <AttributionCircuit onActivateTarget={handleCircuitTarget} />
          </section>

          {/* §3 SYSTEMS & ARTIFACTS */}
          <section id="sec-systems" className="cir-section" aria-labelledby="heading-systems">
            <div className="cir-prose-row">
              <div className="cir-prose">
                <h2 id="heading-systems" className="cir-h2">
                  <span className="cir-sec-num">§3</span> Systems &amp; Engineering Artifacts
                </h2>
                <p className="cir-p">
                  Six shipped systems grouped into personal research/developer instruments and
                  team-built field applications. Select any artifact to open its full monograph
                  inspection sheet—including architecture notes, measured benchmarks, and screenshots
                  or synthetic schematics.
                </p>
              </div>
              <aside className="cir-sidenote" aria-label="Margin note 3">
                <span className="cir-note-num">[3]</span>
                <p>
                  No production data appears in screenshots: <strong>SLSG ID</strong> (real player
                  rosters) and <strong>vidaRPM</strong> (pregnant &amp; postpartum pilot) render
                  architectural schematics built strictly around synthetic data and emulators.
                </p>
              </aside>
            </div>

            <div className="cir-wide-block">
              {projectGroups.map((group) => (
                <div key={group.title} className="cir-project-group">
                  <div className="cir-group-bar">
                    <h3 className="cir-group-heading">{group.title}</h3>
                    <span className="cir-group-count">
                      {group.projects.length} {group.projects.length === 1 ? "artifact" : "artifacts"}
                    </span>
                  </div>

                  <ul className="cir-project-grid">
                    {group.projects.map((project) => {
                      const meta = PROJECT_MONOGRAPH_META[project.id];
                      return (
                        <li key={project.id} className="cir-project-card">
                          <div className="cir-card-top">
                            <span className="cir-card-code">{meta.artifactCode}</span>
                            <span className="cir-card-dates">{project.context}</span>
                          </div>

                          <div className="cir-card-title-row">
                            <h4 className="cir-card-title">
                              <button
                                type="button"
                                className="cir-card-trigger"
                                aria-haspopup="dialog"
                                onClick={(e) => openProjectDialog(project, e.currentTarget)}
                              >
                                {project.name}
                              </button>
                            </h4>
                            <span className="cir-card-cue" aria-hidden="true">
                              Inspect →
                            </span>
                          </div>

                          <p className="cir-card-kind">{project.kind}</p>

                          {project.award && <p className="cir-card-award">★ {project.award}</p>}

                          <p className="cir-card-benchmark">{meta.benchmarkCallout}</p>

                          <div className="cir-card-stack" aria-label={`${project.name} stack`}>
                            {project.stack.map((tech) => (
                              <span key={tech} className="cir-feature-chip">
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="cir-card-links">
                            <ProjectLinks project={project} />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* §4 RESEARCH NOTES & WORKING DRAFTS */}
          <section id="sec-notes" className="cir-section" aria-labelledby="heading-notes">
            <div className="cir-prose-row">
              <div className="cir-prose">
                <h2 id="heading-notes" className="cir-h2">
                  <span className="cir-sec-num">§4</span> Research Notes &amp; Working Drafts
                </h2>
                <p className="cir-p">
                  Notes on mechanistic interpretability, chain-of-thought faithfulness, iterative
                  representation decoding, human–AI coevolution, and empirical skill acquisition. All
                  entries below are active working drafts labeled <code>[Draft / Sample]</code> so
                  their arguments can be read directly without overclaiming publication status.
                </p>
              </div>
              <aside className="cir-sidenote" aria-label="Margin note 4">
                <span className="cir-note-num">[4]</span>
                <p>
                  Toggle the regimes in <strong>Fig. 2</strong> to compare a causally mediated chain
                  of thought against post-hoc rationalization—where surface fluency remains high
                  while internal logit commitment has already diverged.
                </p>
              </aside>
            </div>

            <CotFaithfulnessFigure />

            <div className="cir-prose-row">
              <div className="cir-notes-list">
                {RESEARCH_NOTES.map((note) => {
                  const isOpen = expandedNotes[note.id];
                  const panelId = `note-panel-${note.id}`;
                  return (
                    <article
                      key={note.id}
                      id={`note-${note.id}`}
                      className={`cir-note-card${isOpen ? " is-open" : ""}`}
                    >
                      <div className="cir-note-meta">
                        <span className="cir-note-code">{note.code}</span>
                        <span className="cir-note-status">{note.dateAndStatus}</span>
                      </div>

                      <h3 className="cir-note-title">
                        <button
                          type="button"
                          className="cir-note-toggle"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() =>
                            setExpandedNotes((prev) => ({ ...prev, [note.id]: !prev[note.id] }))
                          }
                        >
                          <span>{note.title}</span>
                          <span className="cir-note-chevron" aria-hidden="true">
                            {isOpen ? "− Hide draft" : "+ Read draft"}
                          </span>
                        </button>
                      </h3>

                      <p className="cir-note-abstract">{note.abstract}</p>

                      <div className="cir-note-tags">
                        {note.tags.map((tag) => (
                          <span key={tag} className="cir-feature-chip">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {isOpen && (
                        <div id={panelId} className="cir-note-drawer">
                          <div className="cir-note-drawer-label">Working Notes · Sample Excerpt</div>
                          <ul className="cir-note-points">
                            {note.sampleTakeaways.map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                          <p className="cir-note-question">
                            <strong>Open research question:</strong> {note.openQuestion}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* §5 EPISTEMOLOGY, SUBLIME PLATE & THESES */}
          <section id="sec-epistemology" className="cir-section" aria-labelledby="heading-epistemology">
            <div className="cir-prose-row">
              <div className="cir-prose">
                <h2 id="heading-epistemology" className="cir-h2">
                  <span className="cir-sec-num">§5</span> Epistemology, Philosophical Grounding &amp;
                  Theses
                </h2>
                <p className="cir-p">
                  Technical alignment research inherits philosophical premises whether it names them
                  or not. Four touchstones—Kant, Hegel, Nietzsche, and Aristotelian{" "}
                  <em>eudaimonia</em>—anchor how I think about interpretability, chain-of-thought
                  monitoring, and the kind of future worth building.
                </p>
              </div>
              <aside className="cir-sidenote" aria-label="Margin note 5">
                <span className="cir-note-num">[5]</span>
                <p>
                  In Friedrich&apos;s <em>Das Eismeer</em> (<strong>Fig. 3</strong>), crystalline
                  geometries crush the ship <em>Griper</em>—an apt emblem for brittle, Goodharted
                  optimization indifferent to the human craft it overwhelms.
                </p>
              </aside>
            </div>

            {/* Four Philosophical Pillars */}
            <div className="cir-wide-block">
              <div className="cir-phil-grid">
                {PHILOSOPHY_PILLARS.map((pillar) => (
                  <article key={pillar.id} id={pillar.anchorId} className="cir-phil-card">
                    <div className="cir-phil-head">
                      <span className="cir-phil-thinker">{pillar.thinker}</span>
                      <span className="cir-feature-chip">{pillar.featureId}</span>
                    </div>
                    <h3 className="cir-phil-concept">{pillar.concept}</h3>
                    <p className="cir-phil-text">{pillar.monographText}</p>
                    <p className="cir-phil-tie">
                      <strong>In practice:</strong> {pillar.engineeringTie}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Fig. 3: Archival Sublime Counterpoint Plate */}
            <figure className="cir-figure cir-figure-wide cir-plate-figure" id="fig-3" aria-labelledby="fig-3-caption">
              <div className="cir-figure-header">
                <div className="cir-figure-title-row">
                  <span className="cir-fig-num">Fig. 3</span>
                  <span className="cir-fig-title">
                    Counterpoint Plate — Rigid Formalism vs. Human Flourishing
                  </span>
                </div>
                <span className="cir-mono-label">Hamburger Kunsthalle · 1823–24</span>
              </div>
              <div className="cir-plate-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mockups/circuits/sea-of-ice.jpg"
                  width={1920}
                  height={1436}
                  alt="Caspar David Friedrich, The Sea of Ice (Das Eismeer), 1823-24: jagged slabs of pale polar ice piled into a monumental pyramid over the crushed hull of a wooden ship under a cold sky."
                  decoding="async"
                  className="cir-plate-img"
                />
              </div>
              <figcaption id="fig-3-caption" className="cir-figcaption">
                <strong>Figure 3.</strong> Caspar David Friedrich, <em>The Sea of Ice</em> (
                <em>Das Eismeer</em>, 1823–24). Sharp, monumental optimization without human
                legibility yields cold geometry that crushes the vessel it surrounds; mechanistic
                interpretability and humane tool design exist to keep capability tethered to{" "}
                <em>eudaimonia</em>.
              </figcaption>
            </figure>

            {/* Interactive Expandable "Things I Believe" Numbered Theses */}
            <div className="cir-prose-row">
              <div className="cir-theses-block">
                <div className="cir-theses-header">
                  <div>
                    <h3 className="cir-theses-title">Things I Believe</h3>
                    <p className="cir-theses-sub">
                      Eight falsifiable commitments guiding my engineering and AI safety work. Click
                      any thesis to inspect its rationale.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="cir-ctrl-btn"
                    onClick={() => {
                      const nextState = !allThesesOpen;
                      const mapped: Record<string, boolean> = {};
                      for (const t of BELIEF_THESES) mapped[t.num] = nextState;
                      setExpandedTheses(mapped);
                    }}
                  >
                    {allThesesOpen ? "Collapse all" : "Expand all"}
                  </button>
                </div>

                <ol className="cir-theses-list">
                  {BELIEF_THESES.map((thesis) => {
                    const isOpen = Boolean(expandedTheses[thesis.num]);
                    const panelId = `thesis-panel-${thesis.num.replace(/\s+/g, "-").toLowerCase()}`;
                    return (
                      <li key={thesis.num} className={`cir-thesis-item${isOpen ? " is-open" : ""}`}>
                        <button
                          type="button"
                          className="cir-thesis-btn"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() =>
                            setExpandedTheses((prev) => ({
                              ...prev,
                              [thesis.num]: !prev[thesis.num],
                            }))
                          }
                        >
                          <span className="cir-thesis-num">{thesis.num}</span>
                          <span className="cir-thesis-claim">{thesis.claim}</span>
                          <span className="cir-thesis-indicator" aria-hidden="true">
                            {isOpen ? "−" : "+"}
                          </span>
                        </button>
                        {isOpen && (
                          <div id={panelId} className="cir-thesis-body">
                            <p>{thesis.elaboration}</p>
                            <span className="cir-feature-chip">{thesis.featureId}</span>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </section>

          {/* Footer / Colophon (padding-bottom: 88px to clear @hub's fixed bottom-right pill) */}
          <footer className="cir-footer">
            <div className="cir-footer-row">
              <div className="cir-footer-col">
                <span className="cir-footer-brand">
                  {site.name} · Transformer Circuits Monograph
                </span>
                <span className="cir-footer-meta">
                  Last updated {site.updated} · {site.place}
                </span>
              </div>
              <div className="cir-footer-links">
                <Link href="/mockups">← All Mockups</Link>
                {links.map((l) => {
                  const external = !l.href.startsWith("mailto:");
                  return (
                    <a
                      key={l.kind}
                      href={l.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                    >
                      {l.label}
                    </a>
                  );
                })}
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    smoothJump("top");
                  }}
                >
                  Back to top ↑
                </a>
              </div>
            </div>
          </footer>
        </main>
      </div>

      {/* Native <dialog> Monograph Project Inspection Sheet */}
      <dialog
        ref={dialogRef}
        className="cir-dialog"
        aria-labelledby="cir-dialog-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
        onClose={() => {
          setOpenProject(null);
          openerRef.current?.focus();
        }}
      >
        {openProject && (
          <div className="cir-dialog-inner">
            <div className="cir-dialog-topbar">
              <div className="cir-dialog-codes">
                <span className="cir-card-code">
                  {PROJECT_MONOGRAPH_META[openProject.id].artifactCode}
                </span>
                <span className="cir-feature-chip">
                  {PROJECT_MONOGRAPH_META[openProject.id].featureTag}
                </span>
              </div>
              <button
                type="button"
                className="cir-dialog-close"
                aria-label="Close"
                onClick={() => dialogRef.current?.close()}
              >
                ×
              </button>
            </div>

            {openProject.shot ? (
              <figure className="cir-dialog-shot">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/projects/${openProject.id}-${dark ? "dark" : "light"}.avif`}
                  width={openProject.shot.width}
                  height={openProject.shot.height}
                  alt={openProject.shot.alt}
                  decoding="async"
                />
                <figcaption>{openProject.shot.caption}</figcaption>
              </figure>
            ) : (
              <ProjectSchematic id={openProject.id} />
            )}

            <div className="cir-dialog-body">
              <p className="cir-dialog-kicker">
                {[openProject.kind, openProject.award, openProject.context]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <h2 id="cir-dialog-title" className="cir-dialog-title">
                {openProject.name}
              </h2>
              <p className="cir-dialog-prose">{openProject.summary}</p>

              <h3 className="cir-dialog-subhead">Architecture &amp; Mechanism</h3>
              <p className="cir-dialog-prose">{openProject.how}</p>

              <h3 className="cir-dialog-subhead">Measured Highlights</h3>
              <ul className="cir-dialog-highlights">
                {openProject.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="cir-dialog-stack">
                {openProject.stack.map((tech) => (
                  <span key={tech} className="cir-feature-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="cir-dialog-links">
                <ProjectLinks project={openProject} />
              </div>

              {prevProject && nextProject && (
                <nav className="cir-dialog-nav" aria-label="Other projects">
                  <button
                    type="button"
                    className="cir-dialog-nav-btn"
                    onClick={() => stepProject(-1)}
                  >
                    <span aria-hidden="true">←</span> {prevProject.name}
                  </button>
                  <span className="cir-dialog-count" aria-live="polite">
                    {openIndex + 1} / {ALL_PROJECTS.length}
                  </span>
                  <button
                    type="button"
                    className="cir-dialog-nav-btn"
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
    </div>
  );
}

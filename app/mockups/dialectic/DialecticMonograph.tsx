"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { education, experience, links, projectGroups, site, type Project } from "@/content/site";
import {
  BELIEF_THESES,
  DIALECTIC_AXES,
  DIALECTIC_STAGES,
  DISPUTATION_NOTES,
  MONOGRAPH_SECTIONS,
  SILICON_JACKETS_ENTRY,
  type DialecticAxisId,
  type DialecticStageId,
} from "./content";

type Edition = "nocturne" | "folio";

const ALL_PROJECTS: Project[] = projectGroups.flatMap((group) => group.projects);
const FOLIO_LABEL_BY_ID: Record<Project["id"], string> = Object.fromEntries(
  ALL_PROJECTS.map((project, index) => [project.id, `Fol. ${String(index + 1).padStart(2, "0")}`]),
) as Record<Project["id"], string>;

function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.links.map((item) =>
        item.href ? (
          <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
            {item.label} ↗
          </a>
        ) : (
          <span key={item.label} className="dia-folio-status">
            {item.label}
          </span>
        ),
      )}
    </>
  );
}

function ArchitecturalPlate({ project }: { project: Project }) {
  if (project.id === "slsg-id") {
    return (
      <div className="dia-arch-plate" role="region" aria-label="SLSG ID architectural diagram">
        <div className="dia-arch-head">
          <span className="dia-arch-title">Schematic Plate · SLSG ID Architecture</span>
          <span className="dia-arch-badge">staff-only app · private repo</span>
        </div>
        <div className="dia-arch-flow">
          <div className="dia-arch-node">
            <span className="dia-arch-node-step">01 · Pitchside PWA</span>
            <span className="dia-arch-node-name">React + Effect</span>
            <span className="dia-arch-node-detail">
              Installable phone app with offline edit queue and role-scoped team views.
            </span>
          </div>
          <div className="dia-arch-node">
            <span className="dia-arch-node-step">02 · Edge Sync</span>
            <span className="dia-arch-node-name">Cloudflare Worker + KV</span>
            <span className="dia-arch-node-detail">
              Queues pitchside ratings and stores full coach evaluations in Cloudflare KV.
            </span>
          </div>
          <div className="dia-arch-node">
            <span className="dia-arch-node-step">03 · Club Ledger</span>
            <span className="dia-arch-node-name">2026–27 Google Sheets</span>
            <span className="dia-arch-node-detail">
              MO Boys division tracks 2,000+ players across a 165-column sheet.
            </span>
          </div>
        </div>
        <p className="dia-arch-footnote">
          Diagram shown in place of live screenshots to protect real youth player and club evaluation records.
        </p>
      </div>
    );
  }

  return (
    <div className="dia-arch-plate" role="region" aria-label="vidaRPM architectural diagram">
      <div className="dia-arch-head">
        <span className="dia-arch-title">Schematic Plate · vidaRPM Pilot Architecture</span>
        <span className="dia-arch-badge">in pilot</span>
      </div>
      <div className="dia-arch-flow">
        <div className="dia-arch-node">
          <span className="dia-arch-node-step">01 · Patient Client</span>
          <span className="dia-arch-node-name">Flutter iOS &amp; Android</span>
          <span className="dia-arch-node-detail">
            Augusta University pregnant &amp; postpartum monitoring, replacing Qualtrics and spreadsheets.
          </span>
        </div>
        <div className="dia-arch-node">
          <span className="dia-arch-node-step">02 · Compliance Store</span>
          <span className="dia-arch-node-name">Firestore + Google Cloud BAA</span>
          <span className="dia-arch-node-detail">
            Role-based access rules and six-year audit-log retention under a Google Cloud BAA.
          </span>
        </div>
        <div className="dia-arch-node">
          <span className="dia-arch-node-step">03 · Delivery Loop</span>
          <span className="dia-arch-node-name">Emulators &amp; Synthetic Data</span>
          <span className="dia-arch-node-detail">
            3-person team led on 1.5-week sprints with keyless CI/CD and zero live patient data in dev.
          </span>
        </div>
      </div>
      <p className="dia-arch-footnote">
        Architectural plate shown in place of app screenshots; vidaRPM is an active clinical pilot for Augusta
        University.
      </p>
    </div>
  );
}

export function DialecticMonograph({ fontClassName }: { fontClassName: string }) {
  const [edition, setEdition] = useState<Edition>("nocturne");
  const [activeSection, setActiveSection] = useState<string>(MONOGRAPH_SECTIONS[0].id);
  const [stageId, setStageId] = useState<DialecticStageId>("kant");
  const [axisId, setAxisId] = useState<DialecticAxisId>("epistemology");
  const [openBeliefs, setOpenBeliefs] = useState<Record<string, boolean>>({ legibility: true });
  const [openNotes, setOpenNotes] = useState<Record<string, boolean>>({ "fastest-route-mastery": true });
  const [openProject, setOpenProject] = useState<Project | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const isFolio = edition === "folio";
  const currentStageIndex = DIALECTIC_STAGES.findIndex((s) => s.id === stageId);
  const currentStage = DIALECTIC_STAGES[currentStageIndex] ?? DIALECTIC_STAGES[0];
  const currentAxis = DIALECTIC_AXES.find((a) => a.id === axisId) ?? DIALECTIC_AXES[0];

  const openProjectIndex = openProject ? ALL_PROJECTS.findIndex((p) => p.id === openProject.id) : -1;
  const prevProject =
    openProjectIndex >= 0 ? ALL_PROJECTS[(openProjectIndex - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length] : null;
  const nextProject = openProjectIndex >= 0 ? ALL_PROJECTS[(openProjectIndex + 1) % ALL_PROJECTS.length] : null;

  useEffect(() => {
    const elements = MONOGRAPH_SECTIONS.map((sec) => document.getElementById(sec.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-14% 0px -62% 0px", threshold: [0, 0.2, 0.5] },
    );

    for (const el of elements) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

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

  function handleSectionJump(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    setActiveSection(id);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  }

  function stepStage(delta: -1 | 1) {
    const nextIdx = (currentStageIndex + delta + DIALECTIC_STAGES.length) % DIALECTIC_STAGES.length;
    setStageId(DIALECTIC_STAGES[nextIdx].id);
  }

  function handleStageTabKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const delta = e.key === "ArrowLeft" ? -1 : 1;
    const nextIdx = (idx + delta + DIALECTIC_STAGES.length) % DIALECTIC_STAGES.length;
    setStageId(DIALECTIC_STAGES[nextIdx].id);
  }

  function toggleBelief(id: string) {
    setOpenBeliefs((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function toggleNote(id: string) {
    setOpenNotes((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function openFolio(project: Project, button: HTMLButtonElement) {
    openerRef.current = button;
    flushSync(() => {
      setOpenProject(project);
    });
    if (dialogRef.current) {
      dialogRef.current.scrollTop = 0;
      dialogRef.current.showModal();
    }
  }

  function stepFolio(delta: -1 | 1) {
    setOpenProject((curr) => {
      if (!curr) return null;
      const idx = ALL_PROJECTS.findIndex((p) => p.id === curr.id);
      return ALL_PROJECTS[(idx + delta + ALL_PROJECTS.length) % ALL_PROJECTS.length];
    });
    if (dialogRef.current) dialogRef.current.scrollTop = 0;
  }

  return (
    <div id="top" className={`dia-root ${fontClassName}`} data-mockup-bleed="" data-dialectic-edition={edition}>
      {/* Top Critical-Edition Header Bar */}
      <header className="dia-topbar">
        <div className="dia-topbar-inner">
          <div className="dia-topbar-left">
            <Link href="/mockups" className="dia-back-link">
              ← Salon Index
            </Link>
            <span className="dia-edition-stamp" aria-hidden="true">
              Band III · Nocturne Monograph · Atlanta / St. Louis
            </span>
          </div>

          <div className="dia-edition-switch" role="group" aria-label="Monograph edition">
            <button
              type="button"
              className="dia-edition-btn"
              aria-pressed={edition === "nocturne"}
              onClick={() => setEdition("nocturne")}
            >
              Nocturne
            </button>
            <button
              type="button"
              className="dia-edition-btn"
              aria-pressed={edition === "folio"}
              onClick={() => setEdition("folio")}
            >
              Vellum Folio
            </button>
          </div>
        </div>
      </header>

      {/* Mobile (<900px) Sticky Horizontal § Pill Index */}
      <nav aria-label="Monograph sections (mobile)" className="dia-mobile-nav">
        {MONOGRAPH_SECTIONS.map((sec) => {
          const active = activeSection === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="dia-mobile-pill"
              data-active={active ? "true" : undefined}
              aria-current={active ? "location" : undefined}
              aria-label={`${sec.sigil} ${sec.label}`}
              onClick={(e) => handleSectionJump(e, sec.id)}
            >
              {sec.shortLabel}
            </a>
          );
        })}
      </nav>

      {/* Two-Column Critical-Edition Shell */}
      <div className="dia-shell">
        {/* Desktop (>=900px) Floating Left-Sidebar § Scholia Labels */}
        <aside className="dia-rail">
          <p className="dia-rail-kicker">Critical Index</p>
          <nav aria-label="Monograph sections">
            <ul className="dia-rail-list">
              {MONOGRAPH_SECTIONS.map((sec) => {
                const active = activeSection === sec.id;
                return (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="dia-rail-link"
                      data-active={active ? "true" : undefined}
                      aria-current={active ? "location" : undefined}
                      onClick={(e) => handleSectionJump(e, sec.id)}
                    >
                      <span className="dia-rail-sigil" aria-hidden="true">
                        {sec.sigil}
                      </span>
                      <span className="dia-rail-text">{sec.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="dia-rail-meta">
            <span className="dia-rail-monogram">{isFolio ? "Vellum Folio" : "Nocturne Salon"}</span>
            <span>{site.place}</span>
            <span>Updated {site.updated}</span>
            <Link href="/mockups" className="dia-back-link">
              ← Salon Index
            </Link>
          </div>
        </aside>

        {/* Main Monograph Column */}
        <main className="dia-main">
          {/* § I · Provenance */}
          <section id="provenance" className="dia-section" aria-labelledby="provenance-heading">
            <div className="dia-hero-grid">
              <div className="dia-hero-copy">
                <p className="dia-hero-kicker">§ I · Provenance &amp; Inquiry</p>
                <h1 id="provenance-heading" className="dia-name">
                  {site.name}
                </h1>
                <p className="dia-headline">{site.headline}</p>
                <p className="dia-place">{site.place}</p>

                <blockquote className="dia-epigraph">
                  <span className="dia-epigraph-label">§ 0 · Statement of Focus</span>
                  <p className="dia-epigraph-text">{site.focus}</p>
                </blockquote>

                <nav aria-label="External profiles and contact" className="dia-links-bar">
                  {links.map((item) => {
                    const external = !item.href.startsWith("mailto:");
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        className="dia-ext-link"
                        target={external ? "_blank" : undefined}
                        rel={external ? "noreferrer" : undefined}
                      >
                        <span>{item.label}</span>
                        <span className="dia-ext-arrow" aria-hidden="true">
                          {external ? "↗" : "→"}
                        </span>
                      </a>
                    );
                  })}
                </nav>
              </div>

              <figure className="dia-plate">
                <div className="dia-plate-frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/mockups/dialectic/two-men-moon.jpg"
                    width={1952}
                    height={1528}
                    alt="Caspar David Friedrich, Two Men Contemplating the Moon (1819–20): two silhouettes standing beside a gnarled oak looking toward a warm crescent moon."
                    decoding="async"
                    className="dia-plate-img"
                  />
                </div>
                <figcaption className="dia-plate-caption">
                  <span className="dia-plate-num">Plate I · Salon Frontispiece</span>
                  <span className="dia-plate-title">Zwei Männer in Betrachtung des Mondes</span>
                  <span className="dia-plate-credit">
                    Caspar David Friedrich, c. 1819–20 · Galerie Neue Meister, Dresden (Public domain)
                  </span>
                </figcaption>
              </figure>
            </div>
          </section>

          {/* § II · Dialectic & Creed */}
          <section id="dialectic" className="dia-section" aria-labelledby="dialectic-heading">
            <div className="dia-section-head">
              <p className="dia-rubric">
                <span className="dia-rubric-line" aria-hidden="true" />
                <span>§ II · Dialectic &amp; Personal Philosophy</span>
              </p>
              <h2 id="dialectic-heading" className="dia-section-title">
                Critique, Externalization, and Synthesis
              </h2>
              <p className="dia-section-lead">
                Three thinkers from the German philosophical tradition—Kant, Hegel, and Nietzsche—frame how I think
                about epistemology, agency, and AI alignment. Step through the four moments or shift the inquiry axis
                to inspect how thesis and antithesis sublate into engineering practice.
              </p>
            </div>

            {/* Interactive Dialectical Triad & Synthesis Reader */}
            <div className="dia-apparatus">
              <div className="dia-axis-bar">
                <span className="dia-axis-label">Inquiry Axis</span>
                <div className="dia-axis-pills" role="group" aria-label="Dialectical inquiry axis">
                  {DIALECTIC_AXES.map((axis) => (
                    <button
                      key={axis.id}
                      type="button"
                      className="dia-axis-btn"
                      aria-pressed={axis.id === axisId}
                      onClick={() => setAxisId(axis.id)}
                    >
                      {axis.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="dia-stage-tabs" role="tablist" aria-label="Dialectical stages">
                {DIALECTIC_STAGES.map((stage, idx) => {
                  const selected = stage.id === stageId;
                  return (
                    <button
                      key={stage.id}
                      id={`dia-tab-${stage.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`dia-panel-${stage.id}`}
                      className="dia-stage-tab"
                      onClick={() => setStageId(stage.id)}
                      onKeyDown={(e) => handleStageTabKeyDown(e, idx)}
                    >
                      <span className="dia-stage-num">
                        {stage.numeral} · {stage.role.split(" · ")[0]}
                      </span>
                      <span className="dia-stage-name">
                        {stage.id === "synthesis" ? "Aufhebung" : stage.thinker.split(" ").slice(-1)[0]}
                      </span>
                      <span className="dia-stage-role">{stage.role.split(" · ")[1]}</span>
                    </button>
                  );
                })}
              </div>

              <div
                id={`dia-panel-${currentStage.id}`}
                role="tabpanel"
                aria-labelledby={`dia-tab-${currentStage.id}`}
                className="dia-stage-panel"
              >
                <div className="dia-stage-header">
                  <h3 className="dia-stage-heading">
                    {currentStage.thinker}: {currentStage.title}
                  </h3>
                  <span className="dia-stage-work">{currentStage.work}</span>
                </div>

                <blockquote className="dia-stage-epigraph">“{currentStage.epigraph}”</blockquote>

                <p className="dia-stage-thesis">{currentStage.thesis}</p>

                <div className="dia-axis-callout">
                  <span className="dia-axis-callout-kicker">
                    Axis · {currentAxis.label} — {currentAxis.question}
                  </span>
                  <p className="dia-axis-callout-prop">{currentStage.axes[axisId].proposition}</p>
                  <p className="dia-axis-callout-body">{currentStage.axes[axisId].scholium}</p>
                </div>

                <div className="dia-triad-strip" aria-label="Triad progression summary">
                  <div className="dia-triad-cell" data-highlight={stageId === "kant" ? "true" : undefined}>
                    <span className="dia-triad-tag">Thesis · Boundary</span>
                    <p className="dia-triad-copy">{currentAxis.triadSummary.thesis}</p>
                  </div>
                  <div
                    className="dia-triad-cell"
                    data-highlight={stageId === "hegel" || stageId === "nietzsche" ? "true" : undefined}
                  >
                    <span className="dia-triad-tag">Antithesis · Tension</span>
                    <p className="dia-triad-copy">{currentAxis.triadSummary.antithesis}</p>
                  </div>
                  <div className="dia-triad-cell" data-highlight={stageId === "synthesis" ? "true" : undefined}>
                    <span className="dia-triad-tag">Aufhebung · Practice</span>
                    <p className="dia-triad-copy">{currentAxis.triadSummary.aufhebung}</p>
                  </div>
                </div>

                <div className="dia-stage-footer">
                  <button type="button" className="dia-step-btn" onClick={() => stepStage(-1)}>
                    ← Previous moment
                  </button>
                  <span className="dia-step-count" aria-live="polite">
                    Moment {currentStageIndex + 1} / {DIALECTIC_STAGES.length}
                  </span>
                  <button type="button" className="dia-step-btn" onClick={() => stepStage(1)}>
                    Next moment →
                  </button>
                </div>
              </div>
            </div>

            {/* Things I Believe + Secondary Friedrich Plate */}
            <div className="dia-creed-layout">
              <div className="dia-creed-col">
                <div className="dia-subhead-row">
                  <h3 className="dia-subhead">Things I Believe</h3>
                  <span className="dia-subhead-hint">Select any thesis to inspect its scholium</span>
                </div>

                <ol className="dia-belief-list">
                  {BELIEF_THESES.map((belief) => {
                    const expanded = Boolean(openBeliefs[belief.id]);
                    const panelId = `dia-belief-${belief.id}`;
                    return (
                      <li key={belief.id} className="dia-belief-item">
                        <button
                          type="button"
                          className="dia-belief-trigger"
                          aria-expanded={expanded}
                          aria-controls={panelId}
                          onClick={() => toggleBelief(belief.id)}
                        >
                          <span className="dia-belief-num">{belief.numeral}</span>
                          <span className="dia-belief-statement">{belief.statement}</span>
                          <span className="dia-belief-meta">
                            <span className="dia-belief-meta-rubric">{belief.rubric}</span>
                            <span className="dia-belief-toggle-mark" aria-hidden="true">
                              {expanded ? "−" : "+"}
                            </span>
                          </span>
                        </button>
                        {expanded && (
                          <div id={panelId} className="dia-belief-scholium">
                            <span className="dia-belief-scholium-tag">Scholium</span>
                            {belief.scholium}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>

              <figure className="dia-plate">
                <div className="dia-plate-frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/mockups/dialectic/wanderer-1280.jpg"
                    width={1280}
                    height={1639}
                    alt="Caspar David Friedrich, Wanderer above the Sea of Fog (1818): a solitary figure in a dark coat standing on a rocky precipice overlooking misty peaks."
                    decoding="async"
                    className="dia-plate-img"
                  />
                </div>
                <figcaption className="dia-plate-caption">
                  <span className="dia-plate-num">Plate II · Epistemic Horizon</span>
                  <span className="dia-plate-title">Der Wanderer über dem Nebelmeer</span>
                  <span className="dia-plate-credit">
                    Caspar David Friedrich, c. 1818 · Kunsthalle Hamburg (Public domain)
                  </span>
                </figcaption>
              </figure>
            </div>
          </section>

          {/* § III · Works & Instruments */}
          <section id="works" className="dia-section" aria-labelledby="works-heading">
            <div className="dia-section-head">
              <p className="dia-rubric">
                <span className="dia-rubric-line" aria-hidden="true" />
                <span>§ III · Works &amp; Instruments</span>
              </p>
              <h2 id="works-heading" className="dia-section-title">
                Catalogue Raisonné
              </h2>
              <p className="dia-section-lead">
                Six built systems—four personal developer and craft instruments, followed by two platforms shipped for
                real teams. Open any folio to inspect architecture, benchmarks, and interface plates.
              </p>
            </div>

            {projectGroups.map((group, groupIndex) => (
              <div key={group.title} className="dia-catalog-group">
                <div className="dia-catalog-group-head">
                  <h3 className="dia-catalog-group-title">{group.title}</h3>
                  <span className="dia-catalog-group-index">
                    Part {groupIndex === 0 ? "I" : "II"} · {group.projects.length} Folios
                  </span>
                </div>

                <ul className="dia-catalog-grid">
                  {group.projects.map((project) => {
                    const folioLabel = FOLIO_LABEL_BY_ID[project.id];
                    return (
                      <li key={project.id} className="dia-folio-card">
                        <div className="dia-folio-top">
                          <span className="dia-folio-id">{folioLabel}</span>
                          <span>{project.context}</span>
                        </div>

                        <h4 className="dia-folio-title">
                          <button
                            type="button"
                            className="dia-folio-open-btn"
                            aria-haspopup="dialog"
                            onClick={(e) => openFolio(project, e.currentTarget)}
                          >
                            {project.name}
                          </button>
                        </h4>

                        <p className="dia-folio-kind">{project.kind}</p>
                        {project.award && <p className="dia-folio-award">{project.award}</p>}

                        <div className="dia-folio-stack" aria-label={`${project.name} stack`}>
                          {project.stack.map((tech) => (
                            <span key={tech} className="dia-stack-tag">
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="dia-folio-foot">
                          <span className="dia-folio-links">
                            <ProjectLinks project={project} />
                          </span>
                          <span className="dia-folio-inspect" aria-hidden="true">
                            inspect folio →
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </section>

          {/* § IV · Disputations & Working Notes */}
          <section id="disputations" className="dia-section" aria-labelledby="disputations-heading">
            <div className="dia-section-head">
              <p className="dia-rubric">
                <span className="dia-rubric-line" aria-hidden="true" />
                <span>§ IV · Disputations &amp; Working Notes</span>
              </p>
              <h2 id="disputations-heading" className="dia-section-title">
                Writing, Marginalia &amp; Seminar Notes
              </h2>
              <p className="dia-section-lead">
                Working drafts and evidence syntheses on deliberate mastery, mechanistic interpretability, iterative
                representation decoding, and human–AI coevolution. Expand any entry to read sample prose and open
                questions.
              </p>
            </div>

            <div className="dia-notes-list">
              {DISPUTATION_NOTES.map((note) => {
                const expanded = Boolean(openNotes[note.id]);
                const drawerId = `dia-note-${note.id}`;
                return (
                  <article key={note.id} className="dia-note-card" data-open={expanded ? "true" : undefined}>
                    <button
                      type="button"
                      className="dia-note-trigger"
                      aria-expanded={expanded}
                      aria-controls={drawerId}
                      onClick={() => toggleNote(note.id)}
                    >
                      <div className="dia-note-meta">
                        <span className="dia-note-folio">
                          {note.folio} · {note.dateOrContext}
                        </span>
                        <span className="dia-note-tag">{note.statusTag}</span>
                      </div>

                      <div className="dia-note-title-row">
                        <span className="dia-note-title">{note.title}</span>
                        <span className="dia-note-caret" aria-hidden="true">
                          {expanded ? "collapse −" : "read sample +"}
                        </span>
                      </div>

                      <p className="dia-note-abstract">{note.abstract}</p>
                    </button>

                    {expanded && (
                      <div id={drawerId} className="dia-note-drawer">
                        <div className="dia-note-prose">
                          {note.sampleParagraphs.map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                          ))}
                        </div>
                        <aside className="dia-note-marginalia" aria-label="Marginalia">
                          <span className="dia-marginalia-label">Marginalium</span>
                          <p className="dia-marginalia-text">{note.marginNote}</p>
                          <span className="dia-marginalia-label">Open Question</span>
                          <p className="dia-marginalia-question">“{note.keyQuestion}”</p>
                        </aside>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          {/* § V · Vita & Colophon */}
          <section id="vita" className="dia-section" aria-labelledby="vita-heading">
            <div className="dia-section-head">
              <p className="dia-rubric">
                <span className="dia-rubric-line" aria-hidden="true" />
                <span>§ V · Vita &amp; Colophon</span>
              </p>
              <h2 id="vita-heading" className="dia-section-title">
                Experience, Hardware &amp; Academic Record
              </h2>
            </div>

            <div className="dia-vita-grid">
              <div className="dia-vita-col">
                <h3 className="dia-vita-col-title">Experience &amp; Laboratories</h3>

                {experience.map((role) => (
                  <div key={role.org} className="dia-vita-entry">
                    <h4 className="dia-vita-org">
                      {role.href ? (
                        <a href={role.href} target="_blank" rel="noreferrer">
                          {role.org} ↗
                        </a>
                      ) : (
                        role.org
                      )}
                    </h4>
                    {role.positions.map((pos, idx) => {
                      const showLocation = pos.location !== role.positions[idx + 1]?.location;
                      const current = pos.dates.toLowerCase().includes("present");
                      return (
                        <p key={`${pos.role}-${pos.dates}`} className="dia-vita-row">
                          <span>{showLocation ? `${pos.role} · ${pos.location}` : pos.role}</span>
                          <span className="dia-vita-when">
                            {current && <span className="dia-vita-dot" aria-hidden="true" />}
                            {pos.dates}
                          </span>
                        </p>
                      );
                    })}
                  </div>
                ))}

                <div className="dia-vita-entry">
                  <h4 className="dia-vita-org">{SILICON_JACKETS_ENTRY.org}</h4>
                  <p className="dia-vita-row">
                    <span>
                      {SILICON_JACKETS_ENTRY.role} · {SILICON_JACKETS_ENTRY.location}
                    </span>
                    <span className="dia-vita-when">
                      <span className="dia-vita-dot" aria-hidden="true" />
                      {SILICON_JACKETS_ENTRY.dates}
                    </span>
                  </p>
                  <p className="dia-vita-note">{SILICON_JACKETS_ENTRY.note}</p>
                </div>
              </div>

              <div className="dia-vita-col">
                <h3 className="dia-vita-col-title">Education</h3>

                <div className="dia-vita-entry">
                  <h4 className="dia-vita-org">
                    <a href={education.href} target="_blank" rel="noreferrer">
                      {education.school} ↗
                    </a>
                  </h4>
                  <p className="dia-vita-row">
                    <span>
                      {education.degree} · {education.detail}
                    </span>
                    <span className="dia-vita-when">{education.dates}</span>
                  </p>
                  <p className="dia-vita-row">
                    <span>{education.location}</span>
                  </p>
                  <p className="dia-vita-note">{education.coursework.join(" · ")}</p>
                </div>
              </div>
            </div>

            <footer className="dia-colophon">
              <div className="dia-colophon-row">
                <p className="dia-colophon-note">
                  Set in Cormorant Garamond, Newsreader, and IBM Plex Mono ·{" "}
                  {isFolio ? "Vellum Folio" : "Nocturne Chiaroscuro"} Edition · Last updated {site.updated}
                </p>
                <nav aria-label="Colophon navigation" className="dia-colophon-links">
                  <Link href="/mockups">← Salon Index</Link>
                  <Link href="/">Live Site (/)</Link>
                  <a href="#top" onClick={(e) => handleSectionJump(e, "provenance")}>
                    ↑ Return to § I
                  </a>
                </nav>
              </div>
            </footer>
          </section>
        </main>
      </div>

      {/* Native <dialog> Critical-Edition Folio Sheet */}
      <dialog
        ref={dialogRef}
        className="dia-dialog"
        aria-labelledby="dia-dialog-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            dialogRef.current?.close();
          }
        }}
        onClose={() => {
          setOpenProject(null);
          openerRef.current?.focus();
        }}
      >
        {openProject && (
          <div className="dia-dialog-inner">
            <div className="dia-dialog-headbar">
              <span className="dia-dialog-folio-label">
                Folio {String(openProjectIndex + 1).padStart(2, "0")} of {String(ALL_PROJECTS.length).padStart(2, "0")}{" "}
                · {openProject.context}
              </span>
              <button
                type="button"
                className="dia-dialog-close"
                aria-label="Close"
                onClick={() => dialogRef.current?.close()}
              >
                ×
              </button>
            </div>

            <figure className="dia-dialog-media">
              {openProject.shot ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/projects/${openProject.id}-${isFolio ? "light" : "dark"}.avif`}
                    width={openProject.shot.width}
                    height={openProject.shot.height}
                    alt={openProject.shot.alt}
                    decoding="async"
                  />
                  <figcaption>{openProject.shot.caption}</figcaption>
                </>
              ) : (
                <ArchitecturalPlate project={openProject} />
              )}
            </figure>

            <div className="dia-dialog-body">
              <p className="dia-dialog-kicker">
                {[openProject.kind, openProject.award, openProject.context].filter(Boolean).join(" · ")}
              </p>
              <h2 id="dia-dialog-title" className="dia-dialog-title">
                {openProject.name}
              </h2>
              <p className="dia-dialog-prose">{openProject.summary}</p>

              <h3 className="dia-dialog-subhead">How it works</h3>
              <p className="dia-dialog-prose">{openProject.how}</p>

              <h3 className="dia-dialog-subhead">Highlights</h3>
              <ul className="dia-dialog-list">
                {openProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="dia-folio-stack" aria-label="Technology stack">
                {openProject.stack.map((tech) => (
                  <span key={tech} className="dia-stack-tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="dia-dialog-links">
                <ProjectLinks project={openProject} />
              </div>

              {prevProject && nextProject && (
                <nav className="dia-dialog-nav" aria-label="Step between project folios">
                  <button type="button" className="dia-dialog-nav-btn" onClick={() => stepFolio(-1)}>
                    ← {prevProject.name}
                  </button>
                  <span className="dia-dialog-count" aria-live="polite">
                    {openProjectIndex + 1} / {ALL_PROJECTS.length}
                  </span>
                  <button type="button" className="dia-dialog-nav-btn" onClick={() => stepFolio(1)}>
                    {nextProject.name} →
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

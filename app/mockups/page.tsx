import type { Metadata } from "next";
import Link from "next/link";
import { IBM_Plex_Mono, Newsreader } from "next/font/google";
import { ThemeToggle } from "@/components/ThemeToggle";
import { site } from "@/content/site";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--hub-serif",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--hub-mono",
});

export const metadata: Metadata = {
  title: `Portfolio Redesign Mockups — ${site.name}`,
  description:
    "Curatorial studio index comparing three bookish editorial portfolio directions for Toby Godat: Der Wanderer (Sublime), Transformer Circuits, and Nocturne (Dialectic).",
};

type Swatch = {
  hex: string;
  name: string;
};

type DirectionCard = {
  id: "sublime" | "circuits" | "dialectic";
  num: string;
  href: string;
  title: string;
  subtitle: string;
  rationale: string;
  swatches: Swatch[];
  typeStack: string;
};

const DIRECTIONS: DirectionCard[] = [
  {
    id: "sublime",
    num: "01",
    href: "/mockups/sublime",
    title: "Der Wanderer",
    subtitle: "Romantic Sublime × Anthropic Editorial",
    rationale:
      "Warm rag paper, crimson rubrication, and Caspar David Friedrich's alpine horizon—pairing gallery restraint with numbered left-rail wayfinding.",
    swatches: [
      { hex: "#F5F1E8", name: "Rag Paper" },
      { hex: "#192026", name: "Slate Ink" },
      { hex: "#7E2F26", name: "Crimson" },
      { hex: "#5D6B73", name: "Alpine Mist" },
    ],
    typeStack: "Newsreader · Plus Jakarta Sans · IBM Plex Mono",
  },
  {
    id: "circuits",
    num: "02",
    href: "/mockups/circuits",
    title: "Transformer Circuits",
    subtitle: "Mechanistic Interpretability Monograph",
    rationale:
      "Anthropic Circuits monograph clarity: ivory reading surface, interactive SVG attribution graphs, feature chips, and marginalia citations.",
    swatches: [
      { hex: "#FAF9F5", name: "Ivory" },
      { hex: "#D97757", name: "Clay" },
      { hex: "#788C5D", name: "Olive" },
      { hex: "#6A9BCC", name: "Sky" },
    ],
    typeStack: "Source Serif 4 · IBM Plex Sans · JetBrains Mono",
  },
  {
    id: "dialectic",
    num: "03",
    href: "/mockups/dialectic",
    title: "Nocturne",
    subtitle: "German Idealism Monograph & Salon",
    rationale:
      "Basalt chiaroscuro and tarnished-gold scholia—an evening salon structured around § I–IV dialectical movement, with a Vellum Folio toggle.",
    swatches: [
      { hex: "#111619", name: "Basalt" },
      { hex: "#EDEAE2", name: "Parchment" },
      { hex: "#C86D4B", name: "Ember" },
      { hex: "#B89B6A", name: "Tarnished Gold" },
    ],
    typeStack: "Cormorant Garamond · Newsreader · IBM Plex Mono",
  },
];

const AUDIT_COMMITMENTS = [
  {
    index: "AUDIT 01",
    gripe: "Rich scrollable depth vs. 100dvh clip",
    resolution:
      "Every direction breathes across full-length Hero, Projects, Work & School, Writing, and Philosophy sections with zero locked viewport clipping.",
    tag: "Unclipped vertical cadence",
  },
  {
    index: "AUDIT 02",
    gripe: "Honest click actions vs. .bio-reveal hijack",
    resolution:
      "Clicks open real project detail dialogs, expand essay samples, or inspect circuit nodes—never hijacking clicks into decorative typewriter reveals.",
    tag: "Predictable affordances",
  },
  {
    index: "AUDIT 03",
    gripe: "Zero clipped access-code gimmick",
    resolution:
      "All six real projects, four clearly tagged [Draft / Sample] essays, and philosophy theses are directly readable without gatekeeping prompts.",
    tag: "Direct content access",
  },
  {
    index: "AUDIT 04",
    gripe: "Responsive 390px single-column stacking",
    resolution:
      "Every layout collapses cleanly to a single legible column at 390×844 with zero horizontal overflow, including open dialogs and expandable blocks.",
    tag: "Verified 1280 & 390px",
  },
  {
    index: "AUDIT 05",
    gripe: "Persistent floating left-rail wayfinding",
    resolution:
      "Desktop carries calm left-rail section markers that fold into a sticky horizontal pill bar on mobile, paired with the bottom-right studio switcher.",
    tag: "Always-reachable nav",
  },
];

function SublimeSpecimen() {
  return (
    <div className="hub-specimen hub-spec-sublime" aria-hidden="true">
      <div className="hub-spec-sublime-grid">
        <div className="hub-spec-rail">
          <span className="hub-spec-rail-item hub-spec-rail-active">
            <span className="hub-spec-rail-dot" />
            01 Folio
          </span>
          <span className="hub-spec-rail-item">02 Work</span>
          <span className="hub-spec-rail-item">03 Built</span>
          <span className="hub-spec-rail-item">04 Notes</span>
          <span className="hub-spec-rail-item">05 Ethos</span>
        </div>

        <div className="hub-spec-sublime-copy">
          <span className="hub-spec-sublime-kicker">Folio I · Editorial</span>
          <span className="hub-spec-sublime-title">Toby Godat</span>
          <span className="hub-spec-sublime-sub">
            Mechanistic interpretability &amp; systems below the stack.
          </span>
          <div className="hub-spec-sublime-rules">
            <span className="hub-spec-rule" />
            <span className="hub-spec-rule hub-spec-rule-short" />
          </div>
        </div>

        <figure className="hub-spec-plate">
          <div className="hub-spec-plate-inner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/mockups/hub/wanderer-thumb.jpg"
              alt="Caspar David Friedrich, Wanderer above the Sea of Fog"
              width={1280}
              height={1639}
              className="hub-spec-wanderer-img"
            />
          </div>
          <figcaption className="hub-spec-plate-cap">Friedrich, 1818</figcaption>
        </figure>
      </div>
    </div>
  );
}

function CircuitsSpecimen() {
  return (
    <div className="hub-specimen hub-spec-circuits" aria-hidden="true">
      <div className="hub-spec-circuits-bar">
        <span className="hub-spec-fig">Fig. 1 · Attribution Circuit</span>
        <span className="hub-spec-chip">f/4096</span>
      </div>

      <svg
        className="hub-spec-svg"
        viewBox="0 0 320 132"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle layer guide columns */}
        <line x1="42" y1="16" x2="42" y2="112" stroke="#181A1F" strokeOpacity="0.08" strokeDasharray="2 3" />
        <line x1="122" y1="16" x2="122" y2="112" stroke="#181A1F" strokeOpacity="0.08" strokeDasharray="2 3" />
        <line x1="204" y1="16" x2="204" y2="112" stroke="#181A1F" strokeOpacity="0.08" strokeDasharray="2 3" />
        <line x1="282" y1="16" x2="282" y2="112" stroke="#181A1F" strokeOpacity="0.08" strokeDasharray="2 3" />

        {/* Attribution edges */}
        <path d="M 68 58 C 84 58, 84 42, 96 42" stroke="#6A9BCC" strokeWidth="1.8" />
        <path d="M 68 62 C 88 62, 88 86, 96 86" stroke="#788C5D" strokeWidth="1.2" strokeOpacity="0.7" />
        <path d="M 148 42 C 164 42, 166 58, 178 58" stroke="#788C5D" strokeWidth="1.8" />
        <path d="M 148 86 C 166 86, 166 64, 178 64" stroke="#D97757" strokeWidth="1.5" strokeDasharray="3 2.5" />
        <path d="M 232 60 C 246 60, 246 58, 256 58" stroke="#D97757" strokeWidth="2.1" />
        <path
          d="M 122 28 C 160 10, 236 10, 276 44"
          stroke="#6A9BCC"
          strokeWidth="1.1"
          strokeDasharray="2.5 2.5"
          strokeOpacity="0.8"
        />

        {/* Node 1: Hardware */}
        <rect x="14" y="45" width="54" height="28" rx="6" fill="#FFFFFF" stroke="#6A9BCC" strokeWidth="1.4" />
        <text x="41" y="57" textAnchor="middle" fill="#181A1F" fontSize="8" fontWeight="600" fontFamily="monospace">
          Hardware
        </text>
        <text x="41" y="67" textAnchor="middle" fill="#466F98" fontSize="6.5" fontFamily="monospace">
          RV32I RTL
        </text>

        {/* Node 2a: Systems */}
        <rect x="96" y="28" width="52" height="28" rx="6" fill="#FFFFFF" stroke="#788C5D" strokeWidth="1.4" />
        <text x="122" y="40" textAnchor="middle" fill="#181A1F" fontSize="8" fontWeight="600" fontFamily="monospace">
          Systems
        </text>
        <text x="122" y="50" textAnchor="middle" fill="#52653B" fontSize="6.5" fontFamily="monospace">
          Rust · TS
        </text>

        {/* Node 2b: Tooling */}
        <rect x="96" y="72" width="52" height="26" rx="6" fill="#FFFFFF" stroke="#181A1F" strokeOpacity="0.22" strokeWidth="1.1" />
        <text x="122" y="83" textAnchor="middle" fill="#3D424B" fontSize="7.5" fontFamily="monospace">
          Agents
        </text>
        <text x="122" y="92" textAnchor="middle" fill="#686D76" fontSize="6.2" fontFamily="monospace">
          MCP · Map
        </text>

        {/* Node 3: Interpretability (highlighted clay focus) */}
        <rect x="178" y="44" width="54" height="32" rx="6" fill="#FCEEE8" stroke="#D97757" strokeWidth="1.7" />
        <text x="205" y="57" textAnchor="middle" fill="#181A1F" fontSize="7.5" fontWeight="600" fontFamily="monospace">
          Interp.
        </text>
        <text x="205" y="68" textAnchor="middle" fill="#9B4326" fontSize="6.5" fontFamily="monospace">
          CoT · SAE
        </text>

        {/* Node 4: Philosophy */}
        <rect x="256" y="44" width="52" height="30" rx="6" fill="#181A1F" stroke="#181A1F" strokeWidth="1.2" />
        <text x="282" y="56" textAnchor="middle" fill="#FAF9F5" fontSize="7.5" fontWeight="600" fontFamily="monospace">
          Ethos
        </text>
        <text x="282" y="67" textAnchor="middle" fill="#D9CBBF" fontSize="6.2" fontFamily="monospace">
          Philosophy
        </text>

        {/* Layer axis ticks */}
        <text x="42" y="124" textAnchor="middle" fill="#636873" fontSize="7" fontFamily="monospace">
          L0
        </text>
        <text x="122" y="124" textAnchor="middle" fill="#636873" fontSize="7" fontFamily="monospace">
          L4
        </text>
        <text x="204" y="124" textAnchor="middle" fill="#9B4326" fontSize="7" fontWeight="600" fontFamily="monospace">
          L12
        </text>
        <text x="282" y="124" textAnchor="middle" fill="#636873" fontSize="7" fontFamily="monospace">
          L24
        </text>
      </svg>

      <div className="hub-spec-circuits-foot">
        <span>Hardware → Systems → Interp. → Philosophy</span>
        <span className="hub-spec-legend">
          <span className="hub-spec-legend-dot">
            <span className="hub-spec-legend-swatch" style={{ background: "#D97757" }} />
            +0.84
          </span>
        </span>
      </div>
    </div>
  );
}

function DialecticSpecimen() {
  return (
    <div className="hub-specimen hub-spec-dialectic" aria-hidden="true">
      <div className="hub-spec-dialectic-grid">
        <div className="hub-spec-scholia">
          <span className="hub-spec-scholia-active">§ I</span>
          <span>§ II</span>
          <span>§ III</span>
          <span>§ IV</span>
        </div>

        <div className="hub-spec-dialectic-body">
          <div className="hub-spec-dialectic-head">
            <span className="hub-spec-dialectic-kicker">Nocturne · Salon</span>
            <span className="hub-spec-dialectic-mode">Vellum ◐</span>
          </div>

          <div className="hub-spec-triad">
            <div className="hub-spec-triad-cell">
              <span className="hub-spec-triad-num">§ I</span>
              <span className="hub-spec-triad-word">Thesis</span>
              <span className="hub-spec-triad-gloss">Silicon &amp; proof</span>
            </div>
            <div className="hub-spec-triad-cell">
              <span className="hub-spec-triad-num">§ II</span>
              <span className="hub-spec-triad-word">Antithesis</span>
              <span className="hub-spec-triad-gloss">Opaque scale</span>
            </div>
            <div className="hub-spec-triad-cell hub-spec-triad-synthesis">
              <span className="hub-spec-triad-num">§ III</span>
              <span className="hub-spec-triad-word">Aufhebung</span>
              <span className="hub-spec-triad-gloss">Kind abundance</span>
            </div>
          </div>

          <div className="hub-spec-epigraph">
            <span>&ldquo;Sapere aude&rdquo; — scholia on agency &amp; alignment</span>
            <span className="hub-spec-epigraph-ref">§ I—IV</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MockupsHubPage() {
  return (
    <div className={`hub-root ${newsreader.variable} ${ibmPlexMono.variable}`}>
      <div className="hub-shell">
        <header className="hub-topbar">
          <div className="hub-topbar-left">
            <span className="hub-folio-tag">Studio Switcher Index</span>
            <span className="hub-topbar-sep" aria-hidden="true">
              /
            </span>
            <Link href="/" className="hub-live-link">
              View live site (/) ↗
            </Link>
          </div>
          <div className="hub-topbar-right">
            <span className="hub-kbd-hint">Keys 1 · 2 · 3 · 0</span>
            <div className="hub-theme-wrap">
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main className="hub-main">
          <section className="hub-hero" aria-labelledby="hub-heading">
            <div className="hub-hero-identity">
              <span className="hub-rubric">Portfolio Redesign Studies · 01 — 03</span>
              <h1 id="hub-heading" className="hub-title">
                {site.name}
              </h1>
              <p className="hub-headline">{site.headline}</p>
              <p className="hub-place">{site.place}</p>
            </div>

            <div className="hub-hero-note">
              <p className="hub-intro">
                Three distinct <em>bookish &amp; editorial</em> redesign studies for{" "}
                tobygodat.com—each built on identical factual data from{" "}
                <code className="hub-code">content/site.ts</code>, exploring a different balance of
                Romantic restraint, mechanistic interpretability monograph clarity, and nocturnal
                philosophical depth.
              </p>
              <div className="hub-meta-strip">
                <span>6 real projects</span>
                <span aria-hidden="true">·</span>
                <span>4 draft essays</span>
                <span aria-hidden="true">·</span>
                <span>Light &amp; dark themes</span>
              </div>
            </div>
          </section>

          <section className="hub-section" aria-labelledby="directions-heading">
            <div className="hub-section-head">
              <div className="hub-section-label">
                <span className="hub-section-num">01</span>
                <h2 id="directions-heading" className="hub-section-title">
                  Redesign Directions
                </h2>
              </div>
              <span className="hub-section-sub">
                Select any specimen to inspect the full interactive route
              </span>
            </div>

            <div className="hub-cards">
              {DIRECTIONS.map((dir) => (
                <Link key={dir.id} href={dir.href} className="hub-card">
                  {dir.id === "sublime" && <SublimeSpecimen />}
                  {dir.id === "circuits" && <CircuitsSpecimen />}
                  {dir.id === "dialectic" && <DialecticSpecimen />}

                  <div className="hub-card-body">
                    <div className="hub-card-head">
                      <span className="hub-card-route">
                        {dir.num} · {dir.href}
                      </span>
                      <h3 className="hub-card-title">{dir.title}</h3>
                      <p className="hub-card-subtitle">{dir.subtitle}</p>
                    </div>

                    <p className="hub-card-rationale">{dir.rationale}</p>

                    <div className="hub-card-specs">
                      <div className="hub-swatches" aria-label={`${dir.title} color palette`}>
                        {dir.swatches.map((swatch) => (
                          <span key={swatch.hex} className="hub-swatch" title={swatch.name}>
                            <span
                              className="hub-swatch-dot"
                              style={{ background: swatch.hex }}
                              aria-hidden="true"
                            />
                            {swatch.hex}
                          </span>
                        ))}
                      </div>

                      <p className="hub-type-stack">
                        <span className="hub-type-label">Type: </span>
                        {dir.typeStack}
                      </p>

                      <div className="hub-card-cta">
                        <span>Open direction {dir.num}</span>
                        <span className="hub-card-arrow" aria-hidden="true">
                          →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="hub-section" aria-labelledby="audit-heading">
            <div className="hub-section-head">
              <div className="hub-section-label">
                <span className="hub-section-num">02</span>
                <h2 id="audit-heading" className="hub-section-title">
                  Design Audit &amp; Shared Commitments
                </h2>
              </div>
              <span className="hub-section-sub">
                Bookish restraint preserved · 5 concrete Will Hamlin audit gripes resolved
              </span>
            </div>

            <div className="hub-audit-grid">
              {AUDIT_COMMITMENTS.map((item) => (
                <article key={item.index} className="hub-audit-card">
                  <span className="hub-audit-index">{item.index}</span>
                  <h3 className="hub-audit-gripe">{item.gripe}</h3>
                  <p className="hub-audit-resolution">{item.resolution}</p>
                  <span className="hub-audit-tag">{item.tag}</span>
                </article>
              ))}
            </div>
          </section>
        </main>

        <footer className="hub-footer">
          <div className="hub-footer-shortcuts">
            <span>Quick switch:</span>
            <span>
              <kbd className="hub-kbd">0</kbd> Index
            </span>
            <span>
              <kbd className="hub-kbd">1</kbd> Sublime
            </span>
            <span>
              <kbd className="hub-kbd">2</kbd> Circuits
            </span>
            <span>
              <kbd className="hub-kbd">3</kbd> Dialectic
            </span>
          </div>
          <Link href="/" className="hub-live-link">
            Return to live site (/) ↗
          </Link>
        </footer>
      </div>
    </div>
  );
}

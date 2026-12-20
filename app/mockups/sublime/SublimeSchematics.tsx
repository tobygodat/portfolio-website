"use client";

import type { Project } from "@/content/site";

type SchematicProps = {
  id: Extract<Project["id"], "slsg-id" | "vidarpm">;
  compact?: boolean;
};

/**
 * Bespoke museum-catalog architectural schematics for projects that cannot display
 * live screenshots (SLSG ID holds real club player data; vidaRPM is a clinical pilot app).
 * Strictly depicts architecture & demo placeholders — zero real user/patient data.
 */
export function SublimeSchematic({ id, compact = false }: SchematicProps) {
  if (id === "slsg-id") {
    return (
      <div className={compact ? "sub-schematic sub-schematic-compact" : "sub-schematic"} aria-hidden="true">
        <div className="sub-schematic-head">
          <span className="sub-schematic-tag">FIG. A · OFFLINE SYNC ARCHITECTURE</span>
          <span className="sub-schematic-badge">STAFF-ONLY PWA</span>
        </div>
        <svg
          className="sub-schematic-svg"
          viewBox="0 0 460 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="presentation"
        >
          {/* Subtle grid hairlines */}
          <line x1="20" y1="95" x2="440" y2="95" className="sub-svg-guide" strokeDasharray="3 4" />

          {/* Node 1: Pitchside PWA */}
          <rect x="20" y="34" width="126" height="118" rx="2" className="sub-svg-box" />
          <line x1="20" y1="58" x2="146" y2="58" className="sub-svg-rule" />
          <text x="30" y="49" className="sub-svg-kicker">01 · PITCHSIDE PWA</text>
          <text x="30" y="78" className="sub-svg-title">React + Effect</text>
          <text x="30" y="96" className="sub-svg-meta">Role-scoped teams</text>
          <text x="30" y="114" className="sub-svg-meta">Offline edit queue</text>
          <rect x="30" y="126" width="96" height="16" rx="1" className="sub-svg-pill" />
          <text x="36" y="137" className="sub-svg-accent">QUEUE: PENDING</text>

          {/* Arrow 1 -> 2 */}
          <line x1="146" y1="95" x2="176" y2="95" className="sub-svg-arrow" />
          <polygon points="176,91 184,95 176,99" className="sub-svg-arrowhead" />

          {/* Node 2: Cloudflare Worker */}
          <rect x="184" y="48" width="112" height="90" rx="2" className="sub-svg-box-accent" />
          <line x1="184" y1="72" x2="296" y2="72" className="sub-svg-rule" />
          <text x="194" y="63" className="sub-svg-kicker">02 · EDGE SYNC</text>
          <text x="194" y="92" className="sub-svg-title">CF Worker</text>
          <text x="194" y="109" className="sub-svg-meta">Access scoped</text>
          <text x="194" y="125" className="sub-svg-meta">Batch reconcile</text>

          {/* Branch Arrows 2 -> 3a & 3b */}
          <path d="M296 80 H314 V56 H330" className="sub-svg-arrow" />
          <polygon points="330,52 338,56 330,60" className="sub-svg-arrowhead" />
          <path d="M296 110 H314 V134 H330" className="sub-svg-arrow" />
          <polygon points="330,130 338,134 330,138" className="sub-svg-arrowhead" />

          {/* Node 3a: Google Sheets */}
          <rect x="338" y="24" width="104" height="62" rx="2" className="sub-svg-box" />
          <text x="348" y="43" className="sub-svg-kicker">2026–27 SHEET</text>
          <text x="348" y="60" className="sub-svg-title">165 Columns</text>
          <text x="348" y="75" className="sub-svg-meta">2,000+ MO Boys</text>

          {/* Node 3b: Cloudflare KV */}
          <rect x="338" y="102" width="104" height="62" rx="2" className="sub-svg-box" />
          <text x="348" y="121" className="sub-svg-kicker">EVALUATIONS</text>
          <text x="348" y="138" className="sub-svg-title">Cloudflare KV</text>
          <text x="348" y="153" className="sub-svg-meta">Team builder</text>
        </svg>
        {!compact && (
          <p className="sub-schematic-caption">
            Architectural schematic only — live screenshots withheld because the staff app holds club player records.
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={compact ? "sub-schematic sub-schematic-compact" : "sub-schematic"} aria-hidden="true">
      <div className="sub-schematic-head">
        <span className="sub-schematic-tag">FIG. B · SYNTHETIC CHECK-IN &amp; BAA AUDIT</span>
        <span className="sub-schematic-badge">IN PILOT</span>
      </div>
      <svg
        className="sub-schematic-svg"
        viewBox="0 0 460 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="presentation"
      >
        <line x1="20" y1="95" x2="440" y2="95" className="sub-svg-guide" strokeDasharray="3 4" />

        {/* Node 1: Flutter Mobile Client (Synthetic) */}
        <rect x="20" y="28" width="132" height="130" rx="2" className="sub-svg-box" />
        <line x1="20" y1="52" x2="152" y2="52" className="sub-svg-rule" />
        <text x="30" y="43" className="sub-svg-kicker">01 · FLUTTER APP</text>
        <text x="30" y="71" className="sub-svg-title">Demo Check-In</text>
        <text x="30" y="88" className="sub-svg-meta">iOS &amp; Android</text>
        <text x="30" y="105" className="sub-svg-meta">Synthetic fixtures</text>
        <text x="30" y="122" className="sub-svg-meta">Replaces surveys</text>
        <rect x="30" y="132" width="104" height="16" rx="1" className="sub-svg-pill" />
        <text x="36" y="143" className="sub-svg-accent">EMULATOR VERIFIED</text>

        {/* Arrow 1 -> 2 */}
        <line x1="152" y1="95" x2="180" y2="95" className="sub-svg-arrow" />
        <polygon points="180,91 188,95 180,99" className="sub-svg-arrowhead" />

        {/* Node 2: Firestore RBAC */}
        <rect x="188" y="44" width="114" height="98" rx="2" className="sub-svg-box-accent" />
        <line x1="188" y1="68" x2="302" y2="68" className="sub-svg-rule" />
        <text x="198" y="59" className="sub-svg-kicker">02 · FIRESTORE</text>
        <text x="198" y="88" className="sub-svg-title">Role-Based</text>
        <text x="198" y="104" className="sub-svg-title">Security Rules</text>
        <text x="198" y="124" className="sub-svg-meta">Keyless CI/CD</text>

        {/* Arrow 2 -> 3 */}
        <line x1="302" y1="95" x2="330" y2="95" className="sub-svg-arrow" />
        <polygon points="330,91 338,95 330,99" className="sub-svg-arrowhead" />

        {/* Node 3: 6-Year BAA Audit Log */}
        <rect x="338" y="34" width="104" height="118" rx="2" className="sub-svg-box" />
        <line x1="338" y1="58" x2="442" y2="58" className="sub-svg-rule" />
        <text x="348" y="49" className="sub-svg-kicker">03 · GCP BAA</text>
        <text x="348" y="78" className="sub-svg-title">Audit Logs</text>
        <text x="348" y="96" className="sub-svg-meta">6-yr retention</text>
        <text x="348" y="114" className="sub-svg-meta">Augusta Univ.</text>
        <text x="348" y="132" className="sub-svg-accent">PILOT PROGRAM</text>
      </svg>
      {!compact && (
        <p className="sub-schematic-caption">
          Synthetic architectural schematic only — built against Firebase emulators and synthetic data; no patient data shown.
        </p>
      )}
    </div>
  );
}

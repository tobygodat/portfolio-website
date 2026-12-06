"use client";

import type { Project } from "@/content/site";

export function ProjectSchematic({ id }: { id: Project["id"] }) {
  if (id === "slsg-id") {
    return (
      <figure className="cir-dialog-schematic">
        <svg
          viewBox="0 0 640 240"
          className="cir-schematic-svg"
          role="img"
          aria-label="Architectural schematic of SLSG ID: pitchside offline PWA queues edits locally and syncs through a Cloudflare Worker to the club's 165-column Google Sheet and Cloudflare KV evaluations store"
        >
          <text x="20" y="26" className="cir-sch-kicker">
            SCHEMATIC · SYNTHETIC ARCHITECTURE (NO REAL PLAYER DATA)
          </text>

          {/* Box 1: Phone PWA */}
          <rect x="20" y="48" width="166" height="148" rx="6" className="cir-sch-box" />
          <text x="34" y="72" className="cir-sch-title">Pitchside PWA</text>
          <text x="34" y="92" className="cir-sch-sub">React · Effect · TS</text>
          <line x1="34" y1="104" x2="172" y2="104" stroke="var(--cir-hairline)" />
          <text x="34" y="124" className="cir-sch-mono">role: assigned teams</text>
          <text x="34" y="144" className="cir-sch-mono">queue: offline edits</text>
          <text x="34" y="164" className="cir-sch-accent">● 2027/28 team builder</text>

          {/* Arrow 1 -> 2 */}
          <line x1="186" y1="122" x2="236" y2="122" stroke="var(--cir-clay)" strokeWidth="2" />
          <polygon points="236,117 246,122 236,127" fill="var(--cir-clay)" />
          <text x="214" y="112" textAnchor="middle" className="cir-sch-edge">sync</text>

          {/* Box 2: Cloudflare Worker */}
          <rect x="248" y="64" width="152" height="116" rx="6" className="cir-sch-box cir-sch-box-accent" />
          <text x="262" y="90" className="cir-sch-title">Cloudflare Worker</text>
          <text x="262" y="110" className="cir-sch-sub">Access-gated API</text>
          <line x1="262" y1="122" x2="386" y2="122" stroke="var(--cir-hairline)" />
          <text x="262" y="142" className="cir-sch-mono">scope check</text>
          <text x="262" y="160" className="cir-sch-mono">idempotent flush</text>

          {/* Arrows 2 -> 3a & 3b */}
          <path d="M 400 102 C 424 102, 424 84, 448 84" fill="none" stroke="var(--cir-sky)" strokeWidth="2" />
          <polygon points="448,79 458,84 448,89" fill="var(--cir-sky)" />
          <path d="M 400 142 C 424 142, 424 162, 448 162" fill="none" stroke="var(--cir-olive)" strokeWidth="2" />
          <polygon points="448,157 458,162 448,167" fill="var(--cir-olive)" />

          {/* Box 3a: Google Sheets */}
          <rect x="460" y="48" width="160" height="72" rx="6" className="cir-sch-box" />
          <text x="474" y="72" className="cir-sch-title">2026–27 Sheets</text>
          <text x="474" y="92" className="cir-sch-mono">165 cols · 2,000+ MO</text>
          <text x="474" y="108" className="cir-sch-sub">ratings &amp; team plans</text>

          {/* Box 3b: Cloudflare KV */}
          <rect x="460" y="132" width="160" height="64" rx="6" className="cir-sch-box" />
          <text x="474" y="156" className="cir-sch-title">Cloudflare KV</text>
          <text x="474" y="176" className="cir-sch-sub">full staff evaluations</text>

          <text x="20" y="222" className="cir-sch-foot">
            Staff-only application behind Cloudflare Access · private repository
          </text>
        </svg>
        <figcaption>
          Architectural diagram of SLSG ID&apos;s offline queue and sync layer (no club roster or player
          data shown).
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="cir-dialog-schematic">
      <svg
        viewBox="0 0 640 240"
        className="cir-schematic-svg"
        role="img"
        aria-label="Architectural schematic of vidaRPM in pilot: Flutter iOS and Android check-in client backed by Cloud Firestore with role-based access rules and six-year audit log retention under a Google Cloud BAA, built against emulators and synthetic data"
      >
        <text x="20" y="26" className="cir-sch-kicker">
          SCHEMATIC · DEMO CHECK-IN &amp; SYNTHETIC EMULATOR PIPELINE (NO PATIENT DATA)
        </text>

        {/* Box 1: Flutter Client */}
        <rect x="20" y="48" width="174" height="148" rx="6" className="cir-sch-box" />
        <text x="34" y="72" className="cir-sch-title">vidaRPM · Flutter</text>
        <text x="34" y="92" className="cir-sch-sub">iOS &amp; Android (in pilot)</text>
        <line x1="34" y1="104" x2="180" y2="104" stroke="var(--cir-hairline)" />
        <text x="34" y="124" className="cir-sch-mono">demo check-in flow</text>
        <text x="34" y="144" className="cir-sch-mono">replaces Qualtrics</text>
        <text x="34" y="164" className="cir-sch-accent">● pregnant &amp; postpartum</text>

        {/* Arrow */}
        <line x1="194" y1="122" x2="244" y2="122" stroke="var(--cir-clay)" strokeWidth="2" />
        <polygon points="244,117 254,122 244,127" fill="var(--cir-clay)" />
        <text x="222" y="112" textAnchor="middle" className="cir-sch-edge">RBAC</text>

        {/* Box 2: Firestore */}
        <rect x="256" y="48" width="174" height="148" rx="6" className="cir-sch-box cir-sch-box-accent" />
        <text x="270" y="72" className="cir-sch-title">Cloud Firestore</text>
        <text x="270" y="92" className="cir-sch-sub">Google Cloud BAA</text>
        <line x1="270" y1="104" x2="416" y2="104" stroke="var(--cir-hairline)" />
        <text x="270" y="124" className="cir-sch-mono">role-based rules</text>
        <text x="270" y="144" className="cir-sch-mono">6-year audit logs</text>
        <text x="270" y="164" className="cir-sch-sub">Augusta University</text>

        {/* Arrow */}
        <line x1="430" y1="122" x2="466" y2="122" stroke="var(--cir-olive)" strokeWidth="2" />
        <polygon points="466,117 476,122 466,127" fill="var(--cir-olive)" />

        {/* Box 3: Dev & CI */}
        <rect x="478" y="48" width="142" height="148" rx="6" className="cir-sch-box" />
        <text x="492" y="72" className="cir-sch-title">Delivery Loop</text>
        <text x="492" y="92" className="cir-sch-sub">3-person team</text>
        <line x1="492" y1="104" x2="606" y2="104" stroke="var(--cir-hairline)" />
        <text x="492" y="124" className="cir-sch-mono">1.5-wk sprints</text>
        <text x="492" y="144" className="cir-sch-mono">emulators only</text>
        <text x="492" y="164" className="cir-sch-mono">synthetic data</text>
        <text x="492" y="182" className="cir-sch-mono">keyless CI/CD</text>

        <text x="20" y="222" className="cir-sch-foot">
          In pilot · Tech Healthcare Consulting @ GT · schematic uses synthetic placeholder data only
        </text>
      </svg>
      <figcaption>
        System schematic for Augusta University&apos;s vidaRPM pilot. Built against local emulators and
        synthetic test records; no real patient screenshots are shown.
      </figcaption>
    </figure>
  );
}

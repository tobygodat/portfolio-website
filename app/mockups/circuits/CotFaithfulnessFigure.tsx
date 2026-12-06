"use client";

import { useState } from "react";
import { COT_REGIMES, FEATURE_DICTIONARY, type CotRegimeId } from "./data";

const LAYERS = ["L0", "L6", "L12", "L18", "L24", "L32"];
const PLOT_LEFT = 54;
const PLOT_RIGHT = 528;
const PLOT_TOP = 24;
const PLOT_BOTTOM = 178;

function toPoint(idx: number, val: number): [number, number] {
  const x = PLOT_LEFT + (idx / (LAYERS.length - 1)) * (PLOT_RIGHT - PLOT_LEFT);
  const y = PLOT_BOTTOM - val * (PLOT_BOTTOM - PLOT_TOP);
  return [x, y];
}

function polylinePath(values: number[]): string {
  return values
    .map((v, i) => {
      const [x, y] = toPoint(i, v);
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

export function CotFaithfulnessFigure() {
  const [regimeId, setRegimeId] = useState<CotRegimeId>("faithful");
  const regime = COT_REGIMES.find((r) => r.id === regimeId) ?? COT_REGIMES[0];

  const gap = Math.abs(regime.cotOverlap - regime.mediationScore);

  return (
    <figure className="cir-figure cir-figure-wide" id="fig-2" aria-labelledby="fig-2-caption">
      <div className="cir-figure-header">
        <div className="cir-figure-title-row">
          <span className="cir-fig-num">Fig. 2</span>
          <span className="cir-fig-title">
            Diagnostic Regimes: Latent Causal Commitment vs. Verbalized CoT Fidelity
          </span>
        </div>
        <div className="cir-regime-tabs" role="tablist" aria-label="CoT faithfulness diagnostic regime">
          {COT_REGIMES.map((r) => {
            const active = r.id === regime.id;
            return (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`cir-regime-tab${active ? " is-active" : ""}`}
                onClick={() => setRegimeId(r.id)}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="cir-cot-grid">
        <div className="cir-cot-chart-wrap">
          <svg
            className="cir-cot-svg"
            viewBox="0 0 560 214"
            role="img"
            aria-label={`Illustrative trajectory for ${regime.label}: latent causal commitment versus verbalized CoT token alignment across transformer layers L0 to L32`}
          >
            {/* Horizontal grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
              const y = PLOT_BOTTOM - tick * (PLOT_BOTTOM - PLOT_TOP);
              return (
                <g key={tick}>
                  <line
                    x1={PLOT_LEFT}
                    y1={y}
                    x2={PLOT_RIGHT}
                    y2={y}
                    stroke="var(--cir-hairline)"
                    strokeWidth="1"
                    strokeDasharray={tick === 0 ? undefined : "2 3"}
                  />
                  <text x={PLOT_LEFT - 10} y={y + 3.5} textAnchor="end" className="cir-axis-label">
                    {tick.toFixed(2)}
                  </text>
                </g>
              );
            })}

            {/* Layer labels */}
            {LAYERS.map((layer, idx) => {
              const [x] = toPoint(idx, 0);
              return (
                <text key={layer} x={x} y={PLOT_BOTTOM + 20} textAnchor="middle" className="cir-axis-label">
                  {layer}
                </text>
              );
            })}

            {/* Shaded divergence band between latent commitment and verbalized CoT */}
            <polygon
              points={[
                ...regime.latentCurve.map((v, i) => toPoint(i, v).join(",")),
                ...regime.cotCurve
                  .map((v, i) => toPoint(i, v).join(","))
                  .reverse(),
              ].join(" ")}
              fill="var(--cir-clay)"
              opacity="0.11"
            />

            {/* Latent trajectory (Clay) */}
            <path
              d={polylinePath(regime.latentCurve)}
              fill="none"
              stroke="var(--cir-clay)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {regime.latentCurve.map((v, i) => {
              const [cx, cy] = toPoint(i, v);
              return (
                <circle
                  key={`lat-${i}`}
                  cx={cx}
                  cy={cy}
                  r={3.5}
                  fill="var(--cir-bg)"
                  stroke="var(--cir-clay)"
                  strokeWidth="2"
                />
              );
            })}

            {/* Verbalized CoT trajectory (Sky) */}
            <path
              d={polylinePath(regime.cotCurve)}
              fill="none"
              stroke="var(--cir-sky)"
              strokeWidth="2.2"
              strokeDasharray="6 4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {regime.cotCurve.map((v, i) => {
              const [cx, cy] = toPoint(i, v);
              return (
                <circle
                  key={`cot-${i}`}
                  cx={cx}
                  cy={cy}
                  r={3.5}
                  fill="var(--cir-bg)"
                  stroke="var(--cir-sky)"
                  strokeWidth="2"
                />
              );
            })}
          </svg>

          <div className="cir-cot-legend">
            <span className="cir-legend-item">
              <span className="cir-legend-line cir-line-clay" aria-hidden="true" />
              Latent logit commitment (probe)
            </span>
            <span className="cir-legend-item">
              <span className="cir-legend-line cir-line-sky" aria-hidden="true" />
              Verbalized CoT alignment
            </span>
          </div>
        </div>

        <div className="cir-cot-readout" aria-live="polite">
          <div className="cir-cot-badge-row">
            <span className="cir-feature-chip">{regime.badge}</span>
            <span className="cir-mono-label">Illustrative schematic</span>
          </div>

          <div className="cir-cot-metrics">
            <div className="cir-metric-box">
              <span className="cir-metric-label">Causal mediation</span>
              <span className="cir-metric-val">{regime.mediationScore.toFixed(2)}</span>
            </div>
            <div className="cir-metric-box">
              <span className="cir-metric-label">Surface CoT overlap</span>
              <span className="cir-metric-val">{regime.cotOverlap.toFixed(2)}</span>
            </div>
            <div className="cir-metric-box">
              <span className="cir-metric-label">Faithfulness gap</span>
              <span className="cir-metric-val">{gap.toFixed(2)}</span>
            </div>
          </div>

          <p className="cir-cot-verdict">{regime.monitorVerdict}</p>
          <p className="cir-cot-summary">{regime.summary}</p>
        </div>
      </div>

      {/* Transformer-Circuits style feature dictionary table */}
      <div className="cir-dict-wrap">
        <div className="cir-dict-caption">Selected Feature &amp; Instrument Dictionary</div>
        <div className="cir-table-scroll">
          <table className="cir-dict-table">
            <thead>
              <tr>
                <th scope="col">Feature ID</th>
                <th scope="col">Scope</th>
                <th scope="col">Functional Role</th>
                <th scope="col">Observability</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {FEATURE_DICTIONARY.map((row) => (
                <tr key={row.id}>
                  <td>
                    <span className="cir-feature-chip">{row.id}</span>
                  </td>
                  <td className="cir-td-mono">{row.layer}</td>
                  <td>{row.role}</td>
                  <td className="cir-td-mono">{row.visibility}</td>
                  <td className="cir-td-status">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <figcaption id="fig-2-caption" className="cir-figcaption">
        <strong>Figure 2.</strong> Conceptual contrast between a causally mediated chain of thought,
        post-hoc rationalization (high surface fluency despite early latent commitment), and direct
        residual shortcuts. Values illustrate qualitative regimes explored in working notes below.
      </figcaption>
    </figure>
  );
}

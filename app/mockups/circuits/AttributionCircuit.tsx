"use client";

import { useMemo, useState } from "react";
import {
  CIRCUIT_EDGES,
  CIRCUIT_LAYERS,
  CIRCUIT_NODES,
  type CircuitEdge,
  type CircuitNode,
  type CircuitTarget,
  type EdgeKind,
} from "./data";

const NODE_W = 172;
const NODE_H = 68;
const NODE_HALF_W = NODE_W / 2;
const NODE_HALF_H = NODE_H / 2;

const EDGE_KIND_META: Record<EdgeKind, { label: string; colorVar: string }> = {
  excitatory: { label: "Excitatory transfer", colorVar: "var(--cir-clay)" },
  structural: { label: "Structural coupling", colorVar: "var(--cir-sky)" },
  grounded: { label: "Empirical constraint", colorVar: "var(--cir-olive)" },
};

function bezierPath(from: CircuitNode, to: CircuitNode): string {
  const x1 = from.x + NODE_HALF_W;
  const y1 = from.y;
  const x2 = to.x - NODE_HALF_W;
  const y2 = to.y;
  const dx = Math.max(36, (x2 - x1) * 0.52);
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

export function AttributionCircuit({
  onActivateTarget,
}: {
  onActivateTarget: (target: CircuitTarget, triggerEl?: HTMLButtonElement | null) => void;
}) {
  const [selectedId, setSelectedId] = useState<string>("cot");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId ?? selectedId;

  const nodeById = useMemo(() => {
    const map = new Map<string, CircuitNode>();
    for (const node of CIRCUIT_NODES) map.set(node.id, node);
    return map;
  }, []);

  const activeNode = nodeById.get(activeId) ?? CIRCUIT_NODES[0];

  const { upstreamEdges, downstreamEdges, relatedNodeIds } = useMemo(() => {
    const up: CircuitEdge[] = [];
    const down: CircuitEdge[] = [];
    const related = new Set<string>([activeNode.id]);

    for (const edge of CIRCUIT_EDGES) {
      if (edge.to === activeNode.id) {
        up.push(edge);
        related.add(edge.from);
      } else if (edge.from === activeNode.id) {
        down.push(edge);
        related.add(edge.to);
      }
    }

    // Also softly include 2-hop upstream/downstream edges? Keeping 1-hop crisp makes causal parents/children unmistakable.
    return { upstreamEdges: up, downstreamEdges: down, relatedNodeIds: related };
  }, [activeNode.id]);

  function stepNode(delta: -1 | 1) {
    const idx = CIRCUIT_NODES.findIndex((n) => n.id === selectedId);
    const next = CIRCUIT_NODES[(idx + delta + CIRCUIT_NODES.length) % CIRCUIT_NODES.length];
    setSelectedId(next.id);
    setHoveredId(null);
  }

  const activeLayer = CIRCUIT_LAYERS.find((l) => l.id === activeNode.layer);

  return (
    <figure className="cir-figure cir-figure-wide" id="fig-1" aria-labelledby="fig-1-caption">
      <div className="cir-figure-header">
        <div className="cir-figure-title-row">
          <span className="cir-fig-num">Fig. 1</span>
          <span className="cir-fig-title">
            Mechanistic Attribution Graph across Toby&apos;s Stack &amp; Inquiry
          </span>
        </div>
        <div className="cir-figure-controls">
          <button
            type="button"
            className="cir-ctrl-btn"
            onClick={() => stepNode(-1)}
            aria-label="Inspect previous circuit node"
          >
            ← Prev node
          </button>
          <button
            type="button"
            className="cir-ctrl-btn"
            onClick={() => stepNode(1)}
            aria-label="Inspect next circuit node"
          >
            Next node →
          </button>
          <button
            type="button"
            className="cir-ctrl-btn"
            onClick={() => {
              setSelectedId("cot");
              setHoveredId(null);
            }}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="cir-legend" aria-label="Edge polarity legend">
        {(Object.keys(EDGE_KIND_META) as EdgeKind[]).map((kind) => (
          <span key={kind} className="cir-legend-item">
            <span
              className="cir-legend-swatch"
              style={{ backgroundColor: EDGE_KIND_META[kind].colorVar }}
              aria-hidden="true"
            />
            {EDGE_KIND_META[kind].label}
          </span>
        ))}
        <span className="cir-legend-hint">Hover or click any feature node to trace causal paths</span>
      </div>

      <div className="cir-svg-stage">
        <svg
          className="cir-circuit-svg"
          viewBox="0 0 920 426"
          role="group"
          aria-label="Interactive four-layer attribution graph connecting hardware substrates, systems tooling, interpretability loops, and philosophical commitments"
        >
          <defs>
            <marker
              id="cir-arrow-excitatory"
              viewBox="0 0 8 8"
              refX="6.5"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--cir-clay)" />
            </marker>
            <marker
              id="cir-arrow-structural"
              viewBox="0 0 8 8"
              refX="6.5"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--cir-sky)" />
            </marker>
            <marker
              id="cir-arrow-grounded"
              viewBox="0 0 8 8"
              refX="6.5"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--cir-olive)" />
            </marker>
          </defs>

          {/* Subtle layer column tracks & labels */}
          {CIRCUIT_LAYERS.map((layer) => (
            <g key={layer.id}>
              <line
                x1={layer.x}
                y1={56}
                x2={layer.x}
                y2={408}
                stroke="var(--cir-hairline)"
                strokeWidth="1"
                strokeDasharray="2 4"
                opacity="0.7"
              />
              <text
                x={layer.x}
                y={24}
                textAnchor="middle"
                className="cir-svg-layer-tag"
              >
                {layer.tag}
              </text>
              <text
                x={layer.x}
                y={42}
                textAnchor="middle"
                className="cir-svg-layer-title"
              >
                {layer.title}
              </text>
            </g>
          ))}

          {/* Attribution edges: draw dimmed edges first, then active edges on top */}
          {CIRCUIT_EDGES.map((edge) => {
            const from = nodeById.get(edge.from);
            const to = nodeById.get(edge.to);
            if (!from || !to) return null;
            const isIncident = edge.from === activeNode.id || edge.to === activeNode.id;
            if (isIncident) return null;
            return (
              <path
                key={`${edge.from}-${edge.to}`}
                d={bezierPath(from, to)}
                fill="none"
                stroke={EDGE_KIND_META[edge.kind].colorVar}
                strokeWidth={1.1 + edge.weight * 0.8}
                opacity={0.16}
                className="cir-svg-edge"
              />
            );
          })}

          {CIRCUIT_EDGES.map((edge) => {
            const from = nodeById.get(edge.from);
            const to = nodeById.get(edge.to);
            if (!from || !to) return null;
            const isIncident = edge.from === activeNode.id || edge.to === activeNode.id;
            if (!isIncident) return null;
            const midX = (from.x + NODE_HALF_W + (to.x - NODE_HALF_W)) / 2;
            const midY = (from.y + to.y) / 2 - 5;
            return (
              <g key={`${edge.from}-${edge.to}-active`}>
                <path
                  d={bezierPath(from, to)}
                  fill="none"
                  stroke={EDGE_KIND_META[edge.kind].colorVar}
                  strokeWidth={1.8 + edge.weight * 1.9}
                  opacity={0.95}
                  markerEnd={`url(#cir-arrow-${edge.kind})`}
                  className="cir-svg-edge cir-svg-edge-active"
                />
                <rect
                  x={midX - 16}
                  y={midY - 9}
                  width={32}
                  height={15}
                  rx={3}
                  fill="var(--cir-bg)"
                  stroke={EDGE_KIND_META[edge.kind].colorVar}
                  strokeWidth="0.9"
                />
                <text
                  x={midX}
                  y={midY + 2}
                  textAnchor="middle"
                  className="cir-svg-edge-weight"
                >
                  {edge.weight.toFixed(2)}
                </text>
              </g>
            );
          })}

          {/* Interactive SVG Feature Nodes */}
          {CIRCUIT_NODES.map((node) => {
            const isSelected = node.id === activeNode.id;
            const isRelated = relatedNodeIds.has(node.id);
            const dimmed = !isRelated;
            const x = node.x - NODE_HALF_W;
            const y = node.y - NODE_HALF_H;
            const barWidth = Math.round((NODE_W - 22) * node.activation);

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-pressed={selectedId === node.id}
                aria-label={`${node.fullTitle} (${node.featureId}), activation ${node.activation.toFixed(2)}`}
                className={`cir-svg-node${isSelected ? " is-selected" : ""}${dimmed ? " is-dimmed" : ""}`}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId((curr) => (curr === node.id ? null : curr))}
                onFocus={() => setSelectedId(node.id)}
                onClick={() => {
                  setSelectedId(node.id);
                  setHoveredId(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(node.id);
                    setHoveredId(null);
                  }
                }}
              >
                <rect
                  x={x}
                  y={y}
                  width={NODE_W}
                  height={NODE_H}
                  rx={6}
                  className="cir-svg-node-box"
                />
                <text x={x + 11} y={y + 20} className="cir-svg-node-fid">
                  {node.featureId}
                </text>
                <text x={x + 11} y={y + 40} className="cir-svg-node-title">
                  {node.shortTitle}
                </text>
                {/* Micro activation meter */}
                <rect
                  x={x + 11}
                  y={y + 52}
                  width={NODE_W - 22}
                  height={4}
                  rx={2}
                  className="cir-svg-meter-track"
                />
                <rect
                  x={x + 11}
                  y={y + 52}
                  width={barWidth}
                  height={4}
                  rx={2}
                  className="cir-svg-meter-fill"
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Touch-friendly node selector pills for effortless mobile & keyboard browsing */}
      <div className="cir-node-pills" role="group" aria-label="Select attribution node">
        {CIRCUIT_NODES.map((node) => {
          const isCurrent = node.id === activeNode.id;
          return (
            <button
              key={node.id}
              type="button"
              className={`cir-node-pill${isCurrent ? " is-active" : ""}`}
              aria-pressed={selectedId === node.id}
              onClick={() => {
                setSelectedId(node.id);
                setHoveredId(null);
              }}
            >
              <span className="cir-node-pill-layer">L{node.layer}</span>
              <span>{node.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Synchronized Feature Inspection Readout Panel */}
      <div className="cir-inspector" aria-live="polite">
        <div className="cir-inspector-top">
          <div className="cir-inspector-id-group">
            <span className="cir-feature-chip">{activeNode.featureId}</span>
            <span className="cir-inspector-layer">
              {activeLayer?.tag} · {activeLayer?.title}
            </span>
          </div>
          <div className="cir-inspector-activation">
            <span className="cir-mono-label">α = {activeNode.activation.toFixed(2)}</span>
            <span className="cir-activation-track" aria-hidden="true">
              <span
                className="cir-activation-fill"
                style={{ width: `${Math.round(activeNode.activation * 100)}%` }}
              />
            </span>
          </div>
        </div>

        <h3 className="cir-inspector-title">{activeNode.fullTitle}</h3>
        <p className="cir-inspector-summary">{activeNode.summary}</p>
        <p className="cir-inspector-causal">
          <strong>Causal role:</strong> {activeNode.causalNote}
        </p>

        <div className="cir-inspector-edges">
          <div className="cir-edge-group">
            <span className="cir-edge-heading">Upstream contributors ({upstreamEdges.length})</span>
            {upstreamEdges.length === 0 ? (
              <span className="cir-edge-empty">Input substrate node (Layer 0 origin)</span>
            ) : (
              <ul className="cir-edge-list">
                {upstreamEdges.map((edge) => {
                  const src = nodeById.get(edge.from);
                  if (!src) return null;
                  return (
                    <li key={edge.from}>
                      <button
                        type="button"
                        className="cir-edge-jump"
                        onClick={() => {
                          setSelectedId(src.id);
                          setHoveredId(null);
                        }}
                      >
                        <span
                          className="cir-edge-dot"
                          style={{ backgroundColor: EDGE_KIND_META[edge.kind].colorVar }}
                          aria-hidden="true"
                        />
                        <span className="cir-edge-name">{src.shortTitle}</span>
                        <span className="cir-edge-w">w={edge.weight.toFixed(2)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="cir-edge-group">
            <span className="cir-edge-heading">Downstream targets ({downstreamEdges.length})</span>
            {downstreamEdges.length === 0 ? (
              <span className="cir-edge-empty">Terminal philosophical commitment (Layer 3)</span>
            ) : (
              <ul className="cir-edge-list">
                {downstreamEdges.map((edge) => {
                  const dst = nodeById.get(edge.to);
                  if (!dst) return null;
                  return (
                    <li key={edge.to}>
                      <button
                        type="button"
                        className="cir-edge-jump"
                        onClick={() => {
                          setSelectedId(dst.id);
                          setHoveredId(null);
                        }}
                      >
                        <span
                          className="cir-edge-dot"
                          style={{ backgroundColor: EDGE_KIND_META[edge.kind].colorVar }}
                          aria-hidden="true"
                        />
                        <span className="cir-edge-name">{dst.shortTitle}</span>
                        <span className="cir-edge-w">w={edge.weight.toFixed(2)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        <div className="cir-inspector-footer">
          <button
            type="button"
            className="cir-primary-action"
            onClick={(e) => onActivateTarget(activeNode.target, e.currentTarget)}
          >
            {activeNode.target.label}
          </button>
          <span className="cir-inspector-meta">
            Edge weights denote conceptual attribution strength across portfolio artifacts.
          </span>
        </div>
      </div>

      <figcaption id="fig-1-caption" className="cir-figcaption">
        <strong>Figure 1.</strong> Mechanistic attribution map tracing how hardware and mathematical
        substrates (<code>L0</code>) feed native systems and agent contracts (<code>L1</code>),
        empirical interpretability and learning loops (<code>L2</code>), and philosophical
        commitments (<code>L3</code>). Select any node to inspect upstream contributors, downstream
        effects, or jump directly to the corresponding project dossier or monograph note.
      </figcaption>
    </figure>
  );
}

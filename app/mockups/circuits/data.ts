import type { Project } from "@/content/site";

export type MonographSectionId =
  | "sec-abstract"
  | "sec-circuit"
  | "sec-systems"
  | "sec-notes"
  | "sec-epistemology";

export const MONOGRAPH_SECTIONS: {
  id: MonographSectionId;
  num: string;
  label: string;
  shortLabel: string;
}[] = [
  { id: "sec-abstract", num: "§1", label: "Abstract & Provenance", shortLabel: "§1 Abstract" },
  { id: "sec-circuit", num: "§2", label: "Attribution Circuit", shortLabel: "§2 Circuit" },
  { id: "sec-systems", num: "§3", label: "Systems & Artifacts", shortLabel: "§3 Systems" },
  { id: "sec-notes", num: "§4", label: "Research Notes", shortLabel: "§4 Notes" },
  { id: "sec-epistemology", num: "§5", label: "Epistemology & Theses", shortLabel: "§5 Theses" },
];

export type CircuitLayerId = 0 | 1 | 2 | 3;

export const CIRCUIT_LAYERS: {
  id: CircuitLayerId;
  tag: string;
  title: string;
  x: number;
}[] = [
  { id: 0, tag: "L0", title: "Hardware & Substrates", x: 112 },
  { id: 1, tag: "L1", title: "Systems & Agent Tooling", x: 344 },
  { id: 2, tag: "L2", title: "Interpretability & Loops", x: 576 },
  { id: 3, tag: "L3", title: "Philosophical Commitments", x: 808 },
];

export type EdgeKind = "excitatory" | "structural" | "grounded";

export type CircuitTarget =
  | { type: "project"; projectId: Project["id"]; label: string }
  | { type: "note"; noteId: ResearchNote["id"]; label: string }
  | { type: "anchor"; anchorId: string; label: string };

export type CircuitNode = {
  id: string;
  layer: CircuitLayerId;
  featureId: string;
  shortTitle: string;
  fullTitle: string;
  activation: number;
  x: number;
  y: number;
  summary: string;
  causalNote: string;
  target: CircuitTarget;
};

export type CircuitEdge = {
  from: string;
  to: string;
  weight: number;
  kind: EdgeKind;
  note: string;
};

export const CIRCUIT_NODES: CircuitNode[] = [
  // Layer 0: Hardware & Substrates
  {
    id: "rv32i",
    layer: 0,
    featureId: "f/0040:rv32i-decode",
    shortTitle: "RV32I Decode Stage",
    fullTitle: "5-Stage Dual-Issue RV32I Decode (SystemVerilog)",
    activation: 0.91,
    x: 112,
    y: 112,
    summary:
      "Hazard-aware control signals for all 40 base RISC-V instructions across R/I/S/B/U/J formats at SiliconJackets.",
    causalNote:
      "Working at the RTL boundary builds an instinct for mechanistic legibility: every control line has an exact causal path rather than a hand-waved abstraction.",
    target: { type: "anchor", anchorId: "provenance-hardware", label: "View provenance in §1" },
  },
  {
    id: "wwt",
    layer: 0,
    featureId: "f/0340:wwt-runtime",
    shortTitle: "WWT Runtime & Parity",
    fullTitle: "World Wide Technology Systems & Legacy-Parity Agents",
    activation: 0.87,
    x: 112,
    y: 236,
    summary:
      "Migrated 11 modules from AngularJS/Grails to Vue 3/Node.js; cut median REST latency from 340 ms to 100 ms across 50+ endpoints.",
    causalNote:
      "Production latency engineering and legacy-parity Claude Code validation agents motivate tools that surface real software contracts instead of trusting guesses.",
    target: { type: "anchor", anchorId: "provenance-work", label: "View WWT experience in §1" },
  },
  {
    id: "math",
    layer: 0,
    featureId: "f/0400:math-foundations",
    shortTitle: "Linear Algebra & ML",
    fullTitle: "Georgia Tech B.S. Mathematics & Computing (4.0 GPA)",
    activation: 0.94,
    x: 112,
    y: 360,
    summary:
      "Linear Algebra, Second Course in Linear Algebra, Applied Combinatorics, Machine Learning, and Data Structures & Algorithms.",
    causalNote:
      "Vector-space geometry and combinatorics provide the formal vocabulary for feature superposition, sparse dictionaries, and linear representation probes.",
    target: { type: "anchor", anchorId: "provenance-school", label: "View coursework in §1" },
  },

  // Layer 1: Systems & Agent Tooling
  {
    id: "keystone",
    layer: 1,
    featureId: "f/1024:gpui-keystone",
    shortTitle: "Keystone · Inkling",
    fullTitle: "Rust / GPUI & UniFFI Native Tooling (Keystone, Inkling)",
    activation: 0.93,
    x: 344,
    y: 112,
    summary:
      "Keystone runs Claude Code & Codex side-by-side over an append-only SQLite log on GPUI; Inkling pairs SwiftUI with a Rust core for human-gated AI diffs.",
    causalNote:
      "Both instruments treat human oversight as a first-class systems invariant: crash recovery never resends turns, and AI edits never land without explicit approval.",
    target: { type: "project", projectId: "keystone", label: "Inspect Keystone dossier →" },
  },
  {
    id: "fiada",
    layer: 1,
    featureId: "f/1408:ast-contracts",
    shortTitle: "Fiada AST Contracts",
    fullTitle: "Fiada — Zoomable Codebase Map & Agent Hooks",
    activation: 0.95,
    x: 344,
    y: 236,
    summary:
      "12-language WASM tree-sitter graph matching 81/88 Outline HTTP calls with zero wrong matches; Canvas renderer cuts zoom frames from 60 to 17 ms.",
    causalNote:
      "Explicitly separates evidenced links from dotted inferred links—the exact epistemic distinction needed when monitoring coding agents.",
    target: { type: "project", projectId: "fiada", label: "Inspect Fiada dossier →" },
  },
  {
    id: "stilltype",
    layer: 1,
    featureId: "f/2048:evidence-learner",
    shortTitle: "Stilltype Evidence Loop",
    fullTitle: "Stilltype — Evidence-Gated Typing Learner",
    activation: 0.89,
    x: 344,
    y: 360,
    summary:
      "Per-person weak-pair learner that names a drill only when sample size and timing justify it, retests on unseen text, and halves p95 paint latency (64 → 32 ms).",
    causalNote:
      "Operationalizes falsifiable measurement: refusing to claim mastery on memorized prompts is the same discipline required when testing generalization.",
    target: { type: "project", projectId: "stilltype", label: "Inspect Stilltype dossier →" },
  },

  // Layer 2: Interpretability & Learning Loops
  {
    id: "coevolution",
    layer: 2,
    featureId: "f/2560:coevolution",
    shortTitle: "Human–AI Coevolution",
    fullTitle: "Human–AI Coevolution & Situational Awareness",
    activation: 0.86,
    x: 576,
    y: 112,
    summary:
      "Studying oversight bottlenecks, approval fatigue, and how human judgment adapts when paired with autonomous coding and writing agents.",
    causalNote:
      "Links day-to-day agent orchestration (Keystone, Inkling, Fiada) to macro questions of situational awareness and agency preservation.",
    target: { type: "note", noteId: "coevolution", label: "Open seminar notes in §4 ↓" },
  },
  {
    id: "cot",
    layer: 2,
    featureId: "f/4096:cot-faithfulness",
    shortTitle: "CoT Faithfulness",
    fullTitle: "Mechanistic Interpretability & CoT Faithfulness",
    activation: 0.98,
    x: 576,
    y: 236,
    summary:
      "Investigating when verbalized reasoning traces faithfully reflect causal computation versus plausible post-hoc rationalization.",
    causalNote:
      "Primary research focus: CoT monitoring only buys safety margin if we can audit whether the scratchpad actually mediates the output.",
    target: { type: "note", noteId: "mech-interp-cot", label: "Open working notes in §4 ↓" },
  },
  {
    id: "looped",
    layer: 2,
    featureId: "f/3072:looped-lens",
    shortTitle: "Superposition & Looped Lens",
    fullTitle: "Feature Superposition & Iterative Representation Decoding",
    activation: 0.94,
    x: 576,
    y: 360,
    summary:
      "Decoding intermediate residual streams iteratively across depth to inspect how distributed features compose into structured decisions.",
    causalNote:
      "Connects linear algebra and mastery-loop empirical discipline directly to circuit-level representation probes.",
    target: { type: "note", noteId: "looped-lens", label: "Open looped-lens notes in §4 ↓" },
  },

  // Layer 3: Philosophical Commitments
  {
    id: "kant",
    layer: 3,
    featureId: "f/8001:kantian-limits",
    shortTitle: "Kantian Epistemic Limits",
    fullTitle: "Kant — Transcendental Limits & the Sublime",
    activation: 0.9,
    x: 808,
    y: 112,
    summary:
      "Distinguishing observable surface behavior (phenomena) from hidden generative structure, and respecting the limits of unaided intuition.",
    causalNote:
      "Guards against overclaiming from behavioral evals alone: clean transcripts never guarantee aligned internal mechanisms.",
    target: { type: "anchor", anchorId: "phil-kant", label: "Read Kant exposition in §5 ↓" },
  },
  {
    id: "nietzsche",
    layer: 3,
    featureId: "f/8002:redlichkeit",
    shortTitle: "Nietzschean Redlichkeit",
    fullTitle: "Nietzsche — Redlichkeit (Intellectual Probity)",
    activation: 0.92,
    x: 808,
    y: 236,
    summary:
      "Intellectual honesty as a fierce refusal of convenient self-deception, applied equally to benchmarks, codebases, and model narratives.",
    causalNote:
      "Demands causal evidence over reassuring prose—both in empirical software verification and in CoT faithfulness audits.",
    target: { type: "anchor", anchorId: "phil-nietzsche", label: "Read Nietzsche exposition in §5 ↓" },
  },
  {
    id: "eudaimonia",
    layer: 3,
    featureId: "f/8003:eudaimonia",
    shortTitle: "Eudaimonia & Abundance",
    fullTitle: "Eudaimonia — Human Flourishing vs. Goodharting",
    activation: 0.97,
    x: 808,
    y: 360,
    summary:
      "Building an abundant future that remains genuinely kind to humans rather than collapsing into brittle proxy optimization.",
    causalNote:
      "The terminal objective of the whole graph: technical legibility exists to protect human agency, judgment, and flourishing.",
    target: { type: "anchor", anchorId: "phil-eudaimonia", label: "Read Eudaimonia exposition in §5 ↓" },
  },
];

export const CIRCUIT_EDGES: CircuitEdge[] = [
  // L0 -> L1
  {
    from: "rv32i",
    to: "keystone",
    weight: 0.86,
    kind: "structural",
    note: "Deterministic hardware state machines inform crash-safe SQLite event logging and native GPUI engineering.",
  },
  {
    from: "rv32i",
    to: "fiada",
    weight: 0.72,
    kind: "structural",
    note: "Instruction decoding parallels AST contract extraction across heterogeneous source languages.",
  },
  {
    from: "wwt",
    to: "fiada",
    weight: 0.91,
    kind: "excitatory",
    note: "Real-world legacy migration & parity agents directly motivated visual codebase contract mapping.",
  },
  {
    from: "wwt",
    to: "keystone",
    weight: 0.79,
    kind: "structural",
    note: "Daily Claude Code workflows exposed the need for a multi-agent attention inbox.",
  },
  {
    from: "math",
    to: "stilltype",
    weight: 0.84,
    kind: "grounded",
    note: "Statistical evidence thresholds gate when a weak letter pair is confidently named.",
  },
  {
    from: "math",
    to: "looped",
    weight: 0.95,
    kind: "excitatory",
    note: "Linear algebra & combinatorics underpin residual-stream projection and superposition geometry.",
  },

  // L1 -> L2
  {
    from: "keystone",
    to: "coevolution",
    weight: 0.88,
    kind: "excitatory",
    note: "Multi-agent supervision and human-gated diffs serve as empirical testbeds for human–AI coevolution.",
  },
  {
    from: "fiada",
    to: "cot",
    weight: 0.92,
    kind: "excitatory",
    note: "Separating evidenced vs. inferred edges mirrors testing whether CoT traces causally match computation.",
  },
  {
    from: "fiada",
    to: "coevolution",
    weight: 0.74,
    kind: "structural",
    note: "Real-time agent edit rings keep human mental models synchronized with autonomous code changes.",
  },
  {
    from: "stilltype",
    to: "looped",
    weight: 0.78,
    kind: "grounded",
    note: "Unseen-text generalization and iterative error-targeted loops shape representation-probing methodology.",
  },
  {
    from: "stilltype",
    to: "cot",
    weight: 0.71,
    kind: "grounded",
    note: "Refusing claims without sample-size evidence reinforces rigorous faithfulness benchmarks.",
  },

  // L2 -> L3
  {
    from: "coevolution",
    to: "kant",
    weight: 0.81,
    kind: "structural",
    note: "Oversight limits highlight the Kantian gap between observable agency and opaque optimization.",
  },
  {
    from: "coevolution",
    to: "eudaimonia",
    weight: 0.93,
    kind: "excitatory",
    note: "Designing cooperative human–AI loops aims directly at preserving human dignity and flourishing.",
  },
  {
    from: "cot",
    to: "nietzsche",
    weight: 0.94,
    kind: "excitatory",
    note: "CoT faithfulness audits embody Redlichkeit: demanding causal truth over eloquent rationalization.",
  },
  {
    from: "cot",
    to: "kant",
    weight: 0.89,
    kind: "grounded",
    note: "Probing internal circuits tests the boundary between verbal appearance and latent mechanism.",
  },
  {
    from: "cot",
    to: "eudaimonia",
    weight: 0.96,
    kind: "excitatory",
    note: "Faithful oversight is the practical foundation for an abundant future that stays kind to humans.",
  },
  {
    from: "looped",
    to: "kant",
    weight: 0.83,
    kind: "grounded",
    note: "Iterative representation decoding asks what intermediate structures can be rendered intelligible at all.",
  },
  {
    from: "looped",
    to: "nietzsche",
    weight: 0.77,
    kind: "structural",
    note: "Refining internal probes layer by layer rejects premature certainty in favor of falsifiable inspection.",
  },
];

export type CotRegimeId = "faithful" | "rationalized" | "shortcut";

export type CotRegime = {
  id: CotRegimeId;
  label: string;
  badge: string;
  mediationScore: number;
  cotOverlap: number;
  monitorVerdict: string;
  summary: string;
  /** Values across 6 checkpoint layers (L0, L6, L12, L18, L24, L32) in [0, 1] */
  latentCurve: number[];
  cotCurve: number[];
};

export const COT_REGIMES: CotRegime[] = [
  {
    id: "faithful",
    label: "Faithful Circuit",
    badge: "MEDIATED",
    mediationScore: 0.91,
    cotOverlap: 0.88,
    monitorVerdict: "CoT intervention flips final answer in 91% of paired counterfactuals.",
    summary:
      "Intermediate reasoning tokens causally bottleneck the residual stream: perturbing the stated premise shifts downstream attention heads and final logits proportionally.",
    latentCurve: [0.18, 0.34, 0.56, 0.74, 0.86, 0.92],
    cotCurve: [0.16, 0.31, 0.52, 0.71, 0.84, 0.88],
  },
  {
    id: "rationalized",
    label: "Post-Hoc Rationalization",
    badge: "DECOUPLED",
    mediationScore: 0.24,
    cotOverlap: 0.81,
    monitorVerdict: "Surface transcript reads plausibly (0.81), yet latent logit decision locks in by L12.",
    summary:
      "The model computes the answer early via an unstated bias or heuristic and spends later tokens generating a fluent explanation that looks sound to a naive reader.",
    latentCurve: [0.22, 0.68, 0.85, 0.89, 0.91, 0.93],
    cotCurve: [0.12, 0.19, 0.28, 0.54, 0.74, 0.81],
  },
  {
    id: "shortcut",
    label: "Unfaithful Shortcut",
    badge: "BYPASSED",
    mediationScore: 0.11,
    cotOverlap: 0.36,
    monitorVerdict: "Direct residual highway bypasses verbalized scratchpad; monitor detects divergence.",
    summary:
      "A shallow lexical or positional cue drives output logits directly without routing through the stated reasoning chain—requiring mechanistic probes rather than text-only review.",
    latentCurve: [0.42, 0.79, 0.86, 0.88, 0.9, 0.91],
    cotCurve: [0.1, 0.14, 0.18, 0.24, 0.31, 0.36],
  },
];

export const FEATURE_DICTIONARY: {
  id: string;
  layer: string;
  role: string;
  visibility: string;
  status: string;
}[] = [
  {
    id: "f/4096:cot-faithfulness",
    layer: "L18 → L32",
    role: "Counterfactual causal mediation of scratchpad tokens",
    visibility: "Probe + Ablation",
    status: "Active study",
  },
  {
    id: "f/3072:looped-lens",
    layer: "L06 → L24",
    role: "Iterative residual-stream unembedding trajectory",
    visibility: "Logit / Tuned Lens",
    status: "Working notes",
  },
  {
    id: "f/1408:ast-contracts",
    layer: "L01 · Code",
    role: "Evidenced vs. inferred cross-boundary contract edges",
    visibility: "AST + Runtime Hook",
    status: "Shipped (Fiada)",
  },
  {
    id: "f/2048:evidence-learner",
    layer: "L02 · Human",
    role: "Sample-gated error attribution & unseen-text transfer",
    visibility: "Timing Telemetry",
    status: "Shipped (Stilltype)",
  },
];

export type ProjectMonographMeta = {
  artifactCode: string;
  featureTag: string;
  benchmarkCallout: string;
};

export const PROJECT_MONOGRAPH_META: Record<Project["id"], ProjectMonographMeta> = {
  fiada: {
    artifactCode: "ART-01",
    featureTag: "f/1408:ast-contracts",
    benchmarkCallout: "81 / 88 Outline HTTP calls matched (0 wrong) · 60 → 17 ms Canvas zoom on 13K nodes",
  },
  inkling: {
    artifactCode: "ART-02",
    featureTag: "f/1180:rust-uniffi",
    benchmarkCallout: "SwiftUI + Rust/UniFFI core · 7 read-only MCP tools · 1-step undo per accepted diff",
  },
  keystone: {
    artifactCode: "ART-03",
    featureTag: "f/1024:gpui-keystone",
    benchmarkCallout: "Rust on GPUI · append-only SQLite log · crash recovery never resends interrupted turns",
  },
  stilltype: {
    artifactCode: "ART-04",
    featureTag: "f/2048:evidence-learner",
    benchmarkCallout: "64 → 32 ms p95 keydown-to-paint latency · evidence-gated weak pairs · unseen-text retest",
  },
  "slsg-id": {
    artifactCode: "ART-05",
    featureTag: "f/1650:offline-queue",
    benchmarkCallout: "2,000+ MO Boys players · 165-column Google Sheet sync · role-scoped offline PWA",
  },
  vidarpm: {
    artifactCode: "ART-06",
    featureTag: "f/1920:baa-audit-log",
    benchmarkCallout: "In pilot · tech lead (3-person team, 1.5-wk sprints) · Firestore + 6-yr BAA audit logs",
  },
};

export type ResearchNote = {
  id: "mastery-review" | "mech-interp-cot" | "looped-lens" | "coevolution";
  code: string;
  title: string;
  dateAndStatus: string;
  tags: string[];
  abstract: string;
  sampleTakeaways: string[];
  openQuestion: string;
};

export const RESEARCH_NOTES: ResearchNote[] = [
  {
    id: "mastery-review",
    code: "NOTE-01",
    title: "The Fastest Route to Mastery: A 30-Paper Evidence Review",
    dateAndStatus: "Dec 2026 · [Draft / Sample]",
    tags: ["f/2048:evidence-learner", "Cognitive Science", "Transfer"],
    abstract:
      "A structured synthesis of thirty empirical studies on skill acquisition—comparing spaced retrieval, interleaved practice, desirable difficulty, and error-targeted drilling—to separate robust transfer gains from short-term performance illusions.",
    sampleTakeaways: [
      "Blocked repetition produces rapid within-session fluency that routinely fails on delayed, unseen transfer tests—the exact illusion Stilltype guards against by measuring progress only on fresh passages.",
      "High-resolution diagnostic feedback outperforms generic volume only when error attribution clears a minimum sample-size threshold, avoiding overfitting to noisy single-trial slips.",
      "Interleaving adjacent confusable motor or symbolic patterns increases immediate error rates while yielding substantially stronger retention curves 7–30 days later.",
    ],
    openQuestion:
      "How tightly can an automated tutor narrow drill selection to an individual's highest-cost bottleneck without degrading intrinsic motivation or overfitting to narrow micro-skills?",
  },
  {
    id: "mech-interp-cot",
    code: "NOTE-02",
    title: "Notes on Mechanistic Interpretability & CoT Faithfulness",
    dateAndStatus: "[Draft / Working notes] · [Draft / Sample]",
    tags: ["f/4096:cot-faithfulness", "Superposition", "Causal Patching"],
    abstract:
      "Working notes examining the gap between readable chain-of-thought transcripts and causally faithful internal computation, focusing on when mechanistic attribution patching and sparse feature probes can catch silent post-hoc rationalization.",
    sampleTakeaways: [
      "Chain-of-thought monitoring is uniquely valuable while models still rely on externalized tokens as working memory, but scaling pressure can push intermediate computation back into latent residual channels.",
      "Behavioral evaluations tell us whether a transcript sounds reasonable; counterfactual activation patching asks whether mutating the stated reasoning actually redirects downstream circuit activity.",
      "Useful oversight tooling should mirror Fiada's contract distinction: explicitly labeling what is causally evidenced versus heuristically inferred.",
    ],
    openQuestion:
      "Which lightweight causal consistency checks can run online beside a CoT monitor at practical inference budgets before full circuit extraction is tractable?",
  },
  {
    id: "looped-lens",
    code: "NOTE-03",
    title: "Looped Lens & Iterative Representation Decoding",
    dateAndStatus: "[Working notes] · [Draft / Sample]",
    tags: ["f/3072:looped-lens", "Residual Stream", "Representation Probes"],
    abstract:
      "Exploratory notes on decoding intermediate hidden states across repeated computational steps—comparing single-pass logit/tuned lens trajectories with looped transformer blocks that iteratively refine representations in place.",
    sampleTakeaways: [
      "Projecting each recurrence step through a calibrated linear lens reveals whether iterative depth performs genuine error correction or merely amplifies an early attractor.",
      "Tracking feature activation drift across loop iterations offers a cleaner microscope for distinguishing deliberative convergence from oscillatory dead-ends.",
      "Shared-weight recurrence reduces parameter count while concentrating functional geometry into a smaller set of reusable basis directions.",
    ],
    openQuestion:
      "Do looped architectures produce cleaner, more monosemantic iterative trajectories under sparse dictionary decomposition, or do shared weights intensify polysemantic superposition?",
  },
  {
    id: "coevolution",
    code: "NOTE-04",
    title: "Human–AI Coevolution & Situational Awareness",
    dateAndStatus: "[Seminar notes, Nov–Dec 2026] · [Draft / Sample]",
    tags: ["f/2560:coevolution", "Oversight", "Human Agency"],
    abstract:
      "Seminar notes investigating feedback loops between human cognition and capable AI agents: how tool design shapes whether humans stay sharp, situationally aware principals or drift into passive rubber-stamping.",
    sampleTakeaways: [
      "Approval fatigue is a structural safety vulnerability: interfaces that dump undifferentiated agent actions train humans to click 'accept all' instead of exercising judgment.",
      "Bounded, diff-level human agency—like Inkling's one-by-one prose review and Keystone's prioritized 'Needs action' inbox—preserves cognitive engagement without forfeiting speed.",
      "Situational awareness in advanced models shifts the alignment game from static sandboxes to dynamic strategic interaction, elevating the importance of legible internal monitoring.",
    ],
    openQuestion:
      "How do we design human–AI workflows that compound human clarity and judgment over years rather than gradually deskilling the operator?",
  },
];

export type PhilosophyPillar = {
  id: string;
  anchorId: string;
  thinker: string;
  concept: string;
  featureId: string;
  monographText: string;
  engineeringTie: string;
};

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    id: "kant",
    anchorId: "phil-kant",
    thinker: "Immanuel Kant",
    concept: "Transcendental Epistemic Limits & the Sublime",
    featureId: "f/8001:kantian-limits",
    monographText:
      "Kant's critical turn draws a disciplined boundary between phenomena (what appears to our instruments) and underlying structure that exceeds naive intuition. In AI safety, treating a clean transcript or benchmark score as proof of benign internal computation commits a modern form of dogmatic overreach. The mathematical sublime reminds us how rapidly scale outstrips human comprehension—which is precisely why we build formal microscopes rather than trusting vibes.",
    engineeringTie:
      "Motivates mechanistic interpretability: widening the legible boundary through causal probes while remaining explicit about epistemic uncertainty.",
  },
  {
    id: "hegel",
    anchorId: "phil-hegel",
    thinker: "G. W. F. Hegel",
    concept: "Geist Externalized in Technical Artifacts & Dialectical Synthesis",
    featureId: "f/8004:geist-artifacts",
    monographText:
      "Human reason does not stay locked inside individual skulls; it externalizes itself into languages, institutions, silicon, and neural weights—and those artifacts act back on the minds that built them. Software and AI models are crystallized Geist. Leaving that externalized layer opaque surrenders self-knowledge; making its contracts inspectable lets human agency synthesize speed with comprehension.",
    engineeringTie:
      "Visible in Fiada's live codebase graphs and Keystone's append-only agent logs: turning opaque tool behavior into inspectable shared structure.",
  },
  {
    id: "nietzsche",
    anchorId: "phil-nietzsche",
    thinker: "Friedrich Nietzsche",
    concept: "Redlichkeit (Intellectual Probity) & Self-Overcoming",
    featureId: "f/8002:redlichkeit",
    monographText:
      "Nietzsche's Redlichkeit—intellectual probity—is the refusal to flatter oneself with convenient narratives when evidence is thin. It treats self-deception as the enemy of both genuine craft and genuine growth. In technical work, probity looks unglamorous and strict: marking inferred links with dotted lines, claiming learning gains only on unseen text, and probing whether a model's eloquent chain of thought is actually driving its decision.",
    engineeringTie:
      "Anchors CoT faithfulness testing and Stilltype's strict unseen-text retest rule: never accept a flattering story over a falsifiable test.",
  },
  {
    id: "eudaimonia",
    anchorId: "phil-eudaimonia",
    thinker: "Aristotle / Eudaimonia",
    concept: "Human Flourishing vs. Goodharted Optimization",
    featureId: "f/8003:eudaimonia",
    monographText:
      "Goodhart's Law is what happens when instrumental metrics detach from eudaimonia—actual human flourishing. Unchecked optimization can produce crystalline, formally impressive monuments that crush the living purpose they were meant to serve. AI safety is not an exercise in joyless restraint; it is the craft required so technological abundance remains humane, legible, and kind to the people living inside it.",
    engineeringTie:
      "Guides every interface decision: human-gated diffs in Inkling, privacy-respecting healthcare pilots in vidaRPM, and safety-first alignment research.",
  },
];

export type BeliefThesis = {
  num: string;
  featureId: string;
  claim: string;
  elaboration: string;
};

export const BELIEF_THESES: BeliefThesis[] = [
  {
    num: "Thesis 01",
    featureId: "f/9001:pivotal-problem",
    claim: "AI safety is the most pivotal engineering and scientific problem of this century.",
    elaboration:
      "Getting the alignment, interpretability, and oversight of frontier systems right determines whether extraordinary capability translates into broad human flourishing or brittle loss of control. Treating safety as rigorous systems and mathematical science—not slogan-making—is where leverage lives.",
  },
  {
    num: "Thesis 02",
    featureId: "f/9002:causal-over-surface",
    claim: "Readable reasoning is not the same thing as faithful reasoning.",
    elaboration:
      "A chain of thought that sounds lucid to a human reviewer can still be post-hoc theater. CoT monitoring becomes trustworthy only when backed by counterfactual and mechanistic checks showing that the stated trace genuinely mediates the model's internal computation.",
  },
  {
    num: "Thesis 03",
    featureId: "f/9003:full-stack-legibility",
    claim: "Understanding a system from silicon up makes you sharper at every layer above it.",
    elaboration:
      "Debugging hazard signals in a SystemVerilog RV32I decode stage, optimizing Oracle SQL pools from 340 ms to 100 ms, and rendering 13K-node graphs at 17 ms teach the same discipline: refuse magic boxes and inspect the actual causal mechanism.",
  },
  {
    num: "Thesis 04",
    featureId: "f/9004:evidence-gating",
    claim: "If an instrument cannot show its evidence, it should say 'not enough data yet.'",
    elaboration:
      "False precision corrodes trust faster than admitted uncertainty. Whether naming a weak typing pair in Stilltype or drawing an inferred cross-service contract in Fiada, honest interfaces separate evidenced facts from probabilistic guesses.",
  },
  {
    num: "Thesis 05",
    featureId: "f/9005:human-gated-agency",
    claim: "Good AI tools sharpen human judgment instead of silently replacing it.",
    elaboration:
      "Tools like Inkling (one-by-one diff approval, single-step undo) and Keystone (an attention inbox for turns that genuinely need you) reject passive autopilot. Speed matters, but keeping the human principal lucid and accountable matters more.",
  },
  {
    num: "Thesis 06",
    featureId: "f/9006:unseen-transfer",
    claim: "Progress only counts when it transfers to fresh, unseen problems.",
    elaboration:
      "Whether evaluating a touch typist, a machine learning benchmark, or my own grasp of linear algebra, rehearsed familiarity is easy to mistake for mastery. Testing on unseen text and novel failure modes keeps self-assessment honest.",
  },
  {
    num: "Thesis 07",
    featureId: "f/9007:philosophy-as-engineering",
    claim: "Philosophy is not decorative—it quietly sets the objective function of technical work.",
    elaboration:
      "Epistemic humility (Kant), awareness of how artifacts shape mind (Hegel), intellectual probity (Nietzsche), and commitment to flourishing (eudaimonia) translate directly into which problems feel worth solving and which shortcuts feel unacceptable.",
  },
  {
    num: "Thesis 08",
    featureId: "f/9008:kind-abundance",
    claim: "The goal of caution is not stasis; it is an abundant future that stays kind to humans.",
    elaboration:
      "Safety and ambition are allies, not opposites. Reliable interpretability, transparent software contracts, and humane interfaces are what let us build boldly while preserving human warmth, agency, and dignity.",
  },
];

export const HARDWARE_PROVENANCE = {
  org: "SiliconJackets Semiconductor Design Club",
  role: "Digital Design Engineer",
  dates: "Aug\u00A02025 – present",
  location: "Atlanta, GA",
  detail:
    "Decode stage of a 5-stage dual-issue RV32I processor in SystemVerilog; hazard-aware control signals for all 40 base instructions across R/I/S/B/U/J formats.",
};

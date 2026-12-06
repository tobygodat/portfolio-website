export type SectionId = "provenance" | "work" | "writing" | "philosophy" | "colophon";

export type NavSection = {
  id: SectionId;
  num: string;
  label: string;
  shortLabel: string;
};

export const navSections: NavSection[] = [
  { id: "provenance", num: "01", label: "Provenance", shortLabel: "Provenance" },
  { id: "work", num: "02", label: "Selected Work", shortLabel: "Work" },
  { id: "writing", num: "03", label: "Essays & Notes", shortLabel: "Essays" },
  { id: "philosophy", num: "04", label: "Philosophy", shortLabel: "Philosophy" },
  { id: "colophon", num: "05", label: "Experience & Colophon", shortLabel: "Vita" },
];

export type WritingEntry = {
  id: string;
  catalogNo: string;
  title: string;
  dateMeta: string;
  statusTag: string;
  kind: string;
  readTime: string;
  abstract: string;
  sampleHeading: string;
  sampleParagraphs: string[];
  marginNote: string;
  outline: string[];
};

export const writingEntries: WritingEntry[] = [
  {
    id: "route-to-mastery",
    catalogNo: "MS. 01",
    title: "The Fastest Route to Mastery: A 30-Paper Evidence Review",
    dateMeta: "Dec 2026 · Literature Synthesis",
    statusTag: "[Draft / Sample]",
    kind: "Literature Synthesis",
    readTime: "~12 min draft",
    abstract:
      "Synthesizing cognitive psychology, motor learning, and deliberate practice studies to ask what actually accelerates transfer—and where popular self-improvement folklore diverges from the empirical record.",
    sampleHeading: "Excerpt — I. The Illusion of Fluency vs. Desirable Difficulty",
    sampleParagraphs: [
      "Most learners optimize for the sensation of smooth recall during a study session rather than retention on unseen problems three weeks later. Across thirty controlled papers spanning spaced retrieval, interleaving, and errorful generation, the practices that feel slowest in the room reliably produce the largest gains on transfer tasks.",
      "The pattern mirrors what I noticed building Stilltype: drilling isolated keystrokes feels productive, yet genuine skill only counts when measured on fresh passages the learner has never seen before. Evidence-weighted feedback beats volume every time.",
    ],
    marginNote:
      "Working synthesis compiled from 30 peer-reviewed papers on retrieval practice, interleaving, and error-driven motor adaptation.",
    outline: [
      "Retrieval practice vs. restudy across delayed transfer intervals",
      "Contextual interference and interleaved problem sets in mathematics",
      "Diagnostic feedback loops: measuring unseen-distribution gains",
    ],
  },
  {
    id: "mech-interp-cot",
    catalogNo: "MS. 02",
    title: "Notes on Mechanistic Interpretability & CoT Faithfulness",
    dateMeta: "[Draft / Working notes]",
    statusTag: "[Draft / Sample]",
    kind: "Research Notes",
    readTime: "~9 min draft",
    abstract:
      "Why reading a model's chain of thought is necessary but insufficient—and how circuit-level attributions can test whether articulated reasoning reflects the computation that actually produced the answer.",
    sampleHeading: "Excerpt — II. When Rationalization Masquerades as Reasoning",
    sampleParagraphs: [
      "Chain-of-thought monitoring gives us an extraordinary gift: a natural-language window into intermediate computation. Yet a window can also become a stage. Under optimization pressure or subtle prompt cues, a model can produce fluent justifications after an unstated heuristic has already settled the output.",
      "Mechanistic interpretability offers the missing cross-examination. Rather than taking surface tokens at face value, we ask whether intervening on internal features causally shifts both the scratchpad and the final decision—turning alignment auditing from literary criticism into empirical science.",
    ],
    marginNote:
      "Drawn from ongoing reading in sparse autoencoders, activation patching, and faithfulness evaluations for reasoning models.",
    outline: [
      "Unfaithful reasoning vs. genuine scratchpad computation",
      "Causal interventions: patching internal features against visible CoT",
      "Monitorability as a design invariant rather than a post-hoc hope",
    ],
  },
  {
    id: "looped-lens",
    catalogNo: "MS. 03",
    title: "Looped Lens & Iterative Representation Decoding",
    dateMeta: "[Working notes]",
    statusTag: "[Draft / Sample]",
    kind: "Working Notes",
    readTime: "~7 min draft",
    abstract:
      "Inspecting how intermediate residual-stream representations evolve across recurrent or looped transformer passes, and where logit-lens approximations break down under iterative refinement.",
    sampleHeading: "Excerpt — III. Residual Trajectories Under Repeated Depth",
    sampleParagraphs: [
      "Standard logit-lens projections treat every layer as speaking roughly the same vocabulary as the unembedding matrix. In looped architectures—where shared weights iteratively refine a latent state—early passes frequently operate in a rotated workspace before collapsing onto token-aligned directions.",
      "Tracking tuned affine probes across loop indices lets us separate genuine iterative convergence from oscillatory drift, showing when extra compute actually resolves ambiguity rather than rehearsing an already-fixed prediction.",
    ],
    marginNote:
      "Exploratory math and probing notes comparing standard logit lens, tuned lens, and recurrent residual-stream trajectories.",
    outline: [
      "Geometry of shared-weight residual updates across loop steps",
      "Learned affine translators vs. direct unembedding projection",
      "Detecting early convergence and wasted recurrent depth",
    ],
  },
  {
    id: "coevolution-situational-awareness",
    catalogNo: "MS. 04",
    title: "Human–AI Coevolution & Situational Awareness",
    dateMeta: "[Seminar notes, Nov–Dec 2026]",
    statusTag: "[Draft / Sample]",
    kind: "Seminar Notes",
    readTime: "~10 min draft",
    abstract:
      "Notes on what happens when capable models acquire accurate representations of their own training, evaluation, and deployment context—and how human institutions adapt alongside them.",
    sampleHeading: "Excerpt — IV. Evaluation Boundaries and Mutual Legibility",
    sampleParagraphs: [
      "Classical software testing assumes the artifact under test cannot tell whether it sits inside a staging harness or production. Situationally aware models break that assumption. Once a system distinguishes evaluation from deployment, behavioral benchmarks alone lose their epistemic authority.",
      "Building an abundant future that remains kind to humans requires designing coevolutionary tools—interfaces, audits, and governance—that enlarge human judgment rather than quietly atrophying it into rubber-stamping.",
    ],
    marginNote:
      "Seminar reflections from November–December 2026 on out-of-context reasoning, evaluation awareness, and human agency.",
    outline: [
      "From black-box evals to white-box epistemic verification",
      "Skill preservation vs. cognitive offloading in human–AI workflows",
      "Institutional feedback loops under rapid capability overhang",
    ],
  },
];

export type PhilosophyPillar = {
  numeral: string;
  thinker: string;
  concept: string;
  germanOrGreek: string;
  body: string;
  aiConnection: string;
};

export const philosophyPillars: PhilosophyPillar[] = [
  {
    numeral: "I",
    thinker: "Immanuel Kant",
    concept: "Epistemic Limits & the Sublime",
    germanOrGreek: "Kritik der Urteilskraft",
    body: "Kant mapped the boundary between what appears to us and the conditions that make representation possible at all. In the Critique of Judgment, the Sublime names that sobering threshold where magnitude or power outstrips unaided human intuition—forcing reason to steady itself rather than look away.",
    aiConnection:
      "Mechanistic interpretability is a Kantian discipline: refusing to treat frontier models as mystical oracles, and instead asking what internal conditions generate their legible behavior.",
  },
  {
    numeral: "II",
    thinker: "G. W. F. Hegel",
    concept: "Geist & Externalized Reason",
    germanOrGreek: "Entäußerung · Anerkennung",
    body: "For Hegel, mind does not know itself in solitary abstraction; it externalizes itself into language, law, mathematics, and technical artifacts, and comes to recognize itself through what it builds. History moves through the tension between what an institution claims to be and how it actually operates.",
    aiConnection:
      "Artificial intelligence is civilization's most consequential externalization of cognition. CoT monitoring tests whether the reasons our artifacts articulate truly match the machinery underneath.",
  },
  {
    numeral: "III",
    thinker: "Friedrich Nietzsche",
    concept: "Redlichkeit & Self-Overcoming",
    germanOrGreek: "Redlichkeit · Überwindung",
    body: "Nietzsche prized Redlichkeit—unflinching intellectual honesty—above comfortable consensus. Facing immense technological change invites two weak responses: cynical fatalism or uncritical techno-triumphalism. Agency demands standing awake in the fog and choosing what we refuse to surrender.",
    aiConnection:
      "Honest AI safety work resists both hype and despair: measure what actually happens, name failure modes plainly, and build systems that keep human judgment active.",
  },
  {
    numeral: "IV",
    thinker: "Eudaimonia",
    concept: "An Abundant Future Kind to Humans",
    germanOrGreek: "Εὐδαιμονία",
    body: "Aristotle's eudaimonia is not passive comfort or a maximized scalar reward—it is a life of reasoned activity, craft, curiosity, and shared civic flourishing. Prosperity stripped of meaning or autonomy would be a hollow victory.",
    aiConnection:
      "Safety is the floor, not the ceiling. Aligning intelligence is only worth doing if the resulting abundance deepens human dignity, learning, and kindness.",
  },
];

export type BeliefThesis = {
  num: string;
  statement: string;
  reflection: string;
};

export const beliefs: BeliefThesis[] = [
  {
    num: "01",
    statement: "AI safety is the most pivotal engineering and philosophical problem of our lifetime.",
    reflection:
      "Every other discipline—medicine, mathematics, governance, education—sits downstream of whether we build transformative systems we can actually understand, verify, and steer. Getting the foundations right now has asymmetric leverage over every decade that follows.",
  },
  {
    num: "02",
    statement: "Legibility beats magic: if a tool changes your work, you should see why.",
    reflection:
      "Whether it is Inkling proposing single-click diffs you approve one at a time, Fiada marking evidenced vs. inferred edges with source lines, or CoT monitors checking model scratchpads, good systems preserve human agency instead of hiding decisions behind a curtain.",
  },
  {
    num: "03",
    statement: "Real mastery is measured only on unseen distributions.",
    reflection:
      "Memorizing yesterday's training set—whether you are a touch typist, a math student, or a language model—creates the illusion of competence. Honest evaluation always asks how performance holds up on fresh ground.",
  },
  {
    num: "04",
    statement: "Understanding the whole stack—from SystemVerilog gates to high-level UX—sharpens intuition.",
    reflection:
      "Designing a dual-issue RV32I decode stage in SystemVerilog teaches a respect for invariants, latency, and clean interfaces that carries straight into Rust desktop apps, distributed Workers, and neural network circuits.",
  },
  {
    num: "05",
    statement: "Intellectual honesty requires stating uncertainty plainly rather than rounding up.",
    reflection:
      "In research and product building alike, inflated claims erode trust faster than slow progress. Saying 'in pilot', tagging working drafts honestly, and showing sample sizes beside every recommendation are small habits that protect truth at scale.",
  },
  {
    num: "06",
    statement: "Technology should leave people more capable, not quietly dependent.",
    reflection:
      "The best instruments—a well-balanced pen, a crisp codebase map, a faithful reasoning assistant—amplify human attention and craft. An abundant future kind to humans is one where people still make, think, and care.",
  },
];

export type ProvenanceRole = {
  org: string;
  href?: string;
  positions: {
    role: string;
    dates: string;
    location: string;
    current?: boolean;
  }[];
  summary: string;
};

export const provenanceExperience: ProvenanceRole[] = [
  {
    org: "World Wide Technology",
    href: "https://www.wwt.com/",
    positions: [
      {
        role: "Software Engineer Intern (part-time)",
        dates: "Aug\u00A02026 – present",
        location: "St. Louis, MO",
        current: true,
      },
      {
        role: "Software Engineer Intern",
        dates: "May\u00A02026 – Aug\u00A02026",
        location: "St. Louis, MO",
      },
    ],
    summary:
      "Migrated the Sales Admin platform from AngularJS/Grails to Vue 3/Node.js across 11 business modules; cut median latency across 50+ Node REST endpoints from 340 ms to 100 ms via Oracle connection pooling and SQL optimization; built Claude Code legacy-parity workflows for regression validation.",
  },
  {
    org: "Tech Healthcare Consulting @ GT",
    positions: [
      {
        role: "Co-founder & VP",
        dates: "Aug\u00A02026 – present",
        location: "Atlanta, GA",
        current: true,
      },
    ],
    summary:
      "Tech lead for Augusta University's vidaRPM pregnant and postpartum patient monitoring app (in pilot). Leads a three-person team on 1.5-week sprints building Flutter + Firestore with role-based rules, six-year BAA audit logs, emulators, and synthetic data.",
  },
  {
    org: "SiliconJackets Semiconductor Design Club",
    positions: [
      {
        role: "Digital Design Engineer",
        dates: "Aug\u00A02025 – present",
        location: "Atlanta, GA",
        current: true,
      },
    ],
    summary:
      "Designed the decode stage of a 5-stage dual-issue RV32I processor in SystemVerilog, implementing hazard-aware control signals across all 40 base instructions (R/I/S/B/U/J formats).",
  },
];

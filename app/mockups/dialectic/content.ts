export type DialecticAxisId = "epistemology" | "agency" | "alignment";

export type DialecticStageId = "kant" | "hegel" | "nietzsche" | "synthesis";

export interface DialecticStage {
  id: DialecticStageId;
  numeral: string;
  role: string;
  thinker: string;
  title: string;
  work: string;
  epigraph: string;
  thesis: string;
  axes: Record<
    DialecticAxisId,
    {
      proposition: string;
      scholium: string;
    }
  >;
}

export interface DialecticAxis {
  id: DialecticAxisId;
  label: string;
  question: string;
  triadSummary: {
    thesis: string;
    antithesis: string;
    aufhebung: string;
  };
}

export interface BeliefThesis {
  id: string;
  numeral: string;
  statement: string;
  rubric: string;
  scholium: string;
}

export interface DisputationNote {
  id: string;
  folio: string;
  title: string;
  dateOrContext: string;
  statusTag: string;
  abstract: string;
  marginNote: string;
  sampleParagraphs: string[];
  keyQuestion: string;
}

export interface MonographSection {
  id: string;
  sigil: string;
  shortLabel: string;
  label: string;
}

export const MONOGRAPH_SECTIONS: MonographSection[] = [
  { id: "provenance", sigil: "§ I", shortLabel: "§ I", label: "Provenance" },
  { id: "dialectic", sigil: "§ II", shortLabel: "§ II", label: "Dialectic & Creed" },
  { id: "works", sigil: "§ III", shortLabel: "§ III", label: "Works & Instruments" },
  { id: "disputations", sigil: "§ IV", shortLabel: "§ IV", label: "Disputations & Notes" },
  { id: "vita", sigil: "§ V", shortLabel: "§ V", label: "Vita & Colophon" },
];

export const DIALECTIC_AXES: DialecticAxis[] = [
  {
    id: "epistemology",
    label: "Epistemology",
    question: "How do we distinguish genuine understanding from plausible surface fluency?",
    triadSummary: {
      thesis: "Kant draws the boundary: verify the conditions of valid inference before trusting claims beyond them.",
      antithesis: "Hegel insists cognition only proves itself by entering external form—proofs, code, and dialogue.",
      aufhebung: "Mechanistic interpretability joins both: inspect the internal circuit, not only the eloquent output.",
    },
  },
  {
    id: "agency",
    label: "Agency & Craft",
    question: "What keeps a builder sovereign while working alongside increasingly capable tools?",
    triadSummary: {
      thesis: "Kant grounds autonomy in rational self-legislation rather than passive deference to external authority.",
      antithesis: "Nietzsche sharpens autonomy into Redlichkeit—unflinching honesty about what you actually built and know.",
      aufhebung: "Human-in-the-loop instruments keep approval explicit, diffs reversible, and the builder holding the pen.",
    },
  },
  {
    id: "alignment",
    label: "AI Alignment & CoT",
    question: "How do we verify that a model's chain of thought reflects the real computation steering its answer?",
    triadSummary: {
      thesis: "Kant warns against mistaking rationalized appearance (Schein) for the underlying causal ground.",
      antithesis: "Hegel and Nietzsche expose how narratives rewrite motives retroactively unless tested under tension.",
      aufhebung: "CoT monitoring grounded in mechanistic interpretability turns polite prose into inspectable mechanism.",
    },
  },
];

export const DIALECTIC_STAGES: DialecticStage[] = [
  {
    id: "kant",
    numeral: "I",
    role: "Thesis · Critique",
    thinker: "Immanuel Kant",
    title: "Critique & Epistemic Boundary",
    work: "Kritik der reinen Vernunft (1781 / 1787)",
    epigraph: "Before trusting an instrument of reason, map the exact boundary of what it can legitimately warrant.",
    thesis:
      "Critique is not cynicism; it is architectural honesty. Knowing where evidence ends prevents confident extrapolation from masquerading as knowledge.",
    axes: {
      epistemology: {
        proposition: "Separate evidenced structure from inferred speculation.",
        scholium:
          "A disciplined epistemology marks confidence explicitly: what is grounded in direct inspection versus what is merely interpolated from context.",
      },
      agency: {
        proposition: "Autonomy requires judging reasons for yourself.",
        scholium:
          "Delegating execution is useful; delegating judgment surrenders agency. Good software surfaces the reason behind a suggestion rather than silently acting.",
      },
      alignment: {
        proposition: "Surface coherence is never sufficient proof of sound reasoning.",
        scholium:
          "Just as Kant distinguished dialectical illusion from valid demonstration, fluent chain-of-thought text can look rigorous while hiding an unfaithful shortcut.",
      },
    },
  },
  {
    id: "hegel",
    numeral: "II",
    role: "Antithesis · Externalization",
    thinker: "G. W. F. Hegel",
    title: "Geist, Externalization & Sublation",
    work: "Phänomenologie des Geistes (1807)",
    epigraph: "A thought kept purely private remains untested; mind discovers what it actually is through the artifacts it builds and contests.",
    thesis:
      "Contradiction is not a dead end—it is the signal that a simpler frame has broken. Sublation (Aufhebung) preserves what worked while lifting it into a tighter structure.",
    axes: {
      epistemology: {
        proposition: "Understanding becomes real when tested in shared artifacts.",
        scholium:
          "Writing a formal proof, shipping a compiler pass, or mapping a codebase forces vague intuitions to confront concrete edge cases.",
      },
      agency: {
        proposition: "Dialogue sharpens what solitary reflection blurs.",
        scholium:
          "Real inquiry happens in salons and code reviews alike—when another mind pushes back on your premises and forces a stronger synthesis.",
      },
      alignment: {
        proposition: "Human–AI coevolution is a reciprocal externalization.",
        scholium:
          "As models mediate more of our reading, coding, and reasoning, we are co-shaping shared epistemic infrastructure; legibility has to be built into the loop early.",
      },
    },
  },
  {
    id: "nietzsche",
    numeral: "III",
    role: "Transvaluation · Redlichkeit",
    thinker: "Friedrich Nietzsche",
    title: "Redlichkeit & Self-Overcoming",
    work: "Die fröhliche Wissenschaft (1882)",
    epigraph: "Intellectual honesty (Redlichkeit) means refusing comforting stories—especially the ones you tell yourself.",
    thesis:
      "Clarity demands temperament as well as logic: testing your own work on unseen ground, cutting dead latency, and preferring hard empirical truth over flattering metrics.",
    axes: {
      epistemology: {
        proposition: "Interrogate the metric before celebrating the score.",
        scholium:
          "Practicing on memorized passages or evaluating models on contaminated benchmarks flatters the ego without expanding real capability.",
      },
      agency: {
        proposition: "Build from first principles instead of drifting with defaults.",
        scholium:
          "Self-overcoming in engineering looks quiet and concrete: stepping down to RTL gates, SQL plans, or GPU frame loops whenever an abstraction leaks.",
      },
      alignment: {
        proposition: "Refuse wishful thinking about powerful systems.",
        scholium:
          "Treating alignment as a solved formality is the deepest dishonesty. Safety research requires looking directly at deceptive or unfaithful failure modes before scale locks them in.",
      },
    },
  },
  {
    id: "synthesis",
    numeral: "IV",
    role: "Aufhebung · Synthesis",
    thinker: "Eudaimonia × Interpretability",
    title: "Eudaimonia & Mechanistic Interpretability",
    work: "Working Synthesis · Georgia Tech / AI Safety",
    epigraph: "An abundant future that stays kind to humans requires systems whose internal reasoning we can inspect, audit, and align.",
    thesis:
      "Bringing Kantian epistemic rigor, Hegelian externalization, and Nietzschean Redlichkeit together yields a practical engineering creed: make complex minds legible so human flourishing stays at the center.",
    axes: {
      epistemology: {
        proposition: "Open the black box instead of guessing from its shadow.",
        scholium:
          "Mechanistic interpretability treats neural networks as comprehensible mathematical objects—tracing features, circuits, and iterative representations rather than settling for behavioral folklore.",
      },
      agency: {
        proposition: "Craft instruments that amplify human clarity, never replace it.",
        scholium:
          "Whether building a codebase map for coding agents or a reading desk with explicit diff review, the measure of a tool is how much sharper and freer the human becomes.",
      },
      alignment: {
        proposition: "Pair CoT monitoring with mechanistic ground truth.",
        scholium:
          "Monitoring chain-of-thought reasoning works best when anchored to internal activation evidence—giving humanity verifiable warning lights rather than hope.",
      },
    },
  },
];

export const BELIEF_THESES: BeliefThesis[] = [
  {
    id: "legibility",
    numeral: "I.",
    rubric: "Epistemics",
    statement: "Legibility precedes trust.",
    scholium:
      "Whether reading a neural network's internal circuits or a codebase dependency graph, confidence should track what you can actually inspect. That is why Fiada distinguishes evidenced links from inferred ones, and why mechanistic interpretability matters before systems grow opaque.",
  },
  {
    id: "human-pen",
    numeral: "II.",
    rubric: "Agency",
    statement: "Good AI tools leave the human holding the pen.",
    scholium:
      "Automation feels magical until it silently rewrites your intent. In Inkling, the model never mutates a draft on its own—every suggestion is ticked or crossed one at a time. In Keystone, each agent session carries its own explicit approval boundary.",
  },
  {
    id: "stack-depth",
    numeral: "III.",
    rubric: "Systems",
    statement: "Work at more than one layer of the stack.",
    scholium:
      "Writing a dual-issue RV32I decode stage in SystemVerilog teaches a different kind of precision than writing Rust on GPUI or TypeScript on Cloudflare Workers. Moving across layers keeps abstractions honest.",
  },
  {
    id: "unseen-ground",
    numeral: "IV.",
    rubric: "Evidence",
    statement: "Only count improvement measured on unseen ground.",
    scholium:
      "Re-running familiar inputs flatters your numbers. Stilltype only claims a gain after retesting on text you have never typed before; alignment and ML evaluations deserve the same intolerance for leakage.",
  },
  {
    id: "latency-respect",
    numeral: "V.",
    rubric: "Craft",
    statement: "Low latency is a form of respect for human attention.",
    scholium:
      "Swapping SVG for Canvas to cut zoom frames from 60 ms to 17 ms, halving typing paint latency from 64 ms to 32 ms, or pooling SQL queries from 340 ms to 100 ms—fast instruments stay out of the way of thought.",
  },
  {
    id: "philosophy-debug",
    numeral: "VI.",
    rubric: "Philosophy",
    statement: "Philosophy is not ornament; it is debugging your premises.",
    scholium:
      "Kant, Hegel, and Nietzsche are worth reading slowly because they interrogate what we take for granted about knowledge, selfhood, and honesty—the exact assumptions hiding underneath AI safety debates.",
  },
  {
    id: "small-teams",
    numeral: "VII.",
    rubric: "Execution",
    statement: "Small teams with tight feedback loops out-ship bureaucracy.",
    scholium:
      "A three-person team running 1.5-week sprints against clean emulators and synthetic data ships real clinical software without drowning in process. Leadership stays grounded when the tech lead still writes code.",
  },
  {
    id: "abundant-kind",
    numeral: "VIII.",
    rubric: "Eudaimonia",
    statement: "Capability without kindness to humans misses the point.",
    scholium:
      "The aim of building safer, more interpretable intelligence is not technical elegance in a vacuum—it is an abundant future where human judgment, curiosity, and flourishing actually survive.",
  },
];

export const DISPUTATION_NOTES: DisputationNote[] = [
  {
    id: "fastest-route-mastery",
    folio: "Disp. I",
    title: "The Fastest Route to Mastery: A 30-Paper Evidence Review",
    dateOrContext: "Dec 2026",
    statusTag: "[Draft / Sample]",
    abstract:
      "A structured synthesis of cognitive-science and motor-learning studies separating high-leverage practice loops—error-targeted drilling, retrieval spacing, and fresh-transfer retesting—from comforting repetition.",
    marginNote: "Empirical grounding behind Stilltype's play → diagnose → drill → fresh-retest loop.",
    sampleParagraphs: [
      "Most practice routines confuse fluency during the drill with durable skill afterward. Across thirty papers spanning motor timing, perceptual learning, and retrieval practice, the sharpest divergence appears when learners are evaluated on novel transfer items rather than the exact material just rehearsed.",
      "Effective feedback has two strict requirements: it must isolate a specific bottleneck backed by enough observations to beat noise, and it must verify gains on unseen material. When a system recommends a drill without stating its sample size or timing cost, the learner cannot distinguish genuine weakness from variance.",
    ],
    keyQuestion: "Where does targeted micro-drilling beat broad volume, and when does over-drilling cause local overfitting?",
  },
  {
    id: "mech-interp-cot",
    folio: "Disp. II",
    title: "Notes on Mechanistic Interpretability & CoT Faithfulness",
    dateOrContext: "Working notes",
    statusTag: "[Draft / Working notes] · [Draft / Sample]",
    abstract:
      "Examining why chain-of-thought monitoring cannot rely solely on reading surface prose, and how causal feature tracing can test whether stated reasoning reflects the computation producing the answer.",
    marginNote: "Core thesis: plausible narrative ≠ causal mechanism.",
    sampleParagraphs: [
      "Chain-of-thought traces are an extraordinary window into model behavior, yet they remain vulnerable to post-hoc rationalization: a model can arrive at an answer via a shortcut heuristic and then narrate a clean, textbook justification after the fact.",
      "Pairing CoT monitors with mechanistic probes shifts the question from 'does this explanation sound reasonable?' to 'did the intermediate representations mediating this token actually depend on the stated steps?' Even partial causal verification changes what a monitor can catch under distribution shift.",
    ],
    keyQuestion: "Which lightweight mechanistic signals give CoT monitors the highest recall on unfaithful rationalizations?",
  },
  {
    id: "looped-lens",
    folio: "Disp. III",
    title: "Looped Lens & Iterative Representation Decoding",
    dateOrContext: "Working notes",
    statusTag: "[Working notes] · [Draft / Sample]",
    abstract:
      "Notes on probing intermediate hidden states across iterative or looped transformer computation—watching candidate predictions refine, oscillate, or sharpen before final unembedding.",
    marginNote: "Comparing static logit-lens projections against iterative refinement trajectories.",
    sampleParagraphs: [
      "Standard logit-lens projections read a single forward pass layer by layer, showing early guesses converging toward the final token. In looped or iteratively refined architectures, the same weight block acts repeatedly on a shared residual stream, turning depth into a dynamical trajectory.",
      "Decoding representations across iterations lets us ask whether extra compute is genuinely resolving hard subproblems—or merely sharpening confidence in an early heuristic. Watching where representations flip versus where they plateau offers a concrete diagnostic for adaptive compute.",
    ],
    keyQuestion: "How do representation trajectories differ between genuine multi-step deduction and confidence amplification?",
  },
  {
    id: "human-ai-coevolution",
    folio: "Disp. IV",
    title: "Human–AI Coevolution & Situational Awareness",
    dateOrContext: "Seminar notes, Nov–Dec 2026",
    statusTag: "[Seminar notes, Nov–Dec 2026] · [Draft / Sample]",
    abstract:
      "Reflections on how human habits of reading, verification, and agency coevolve with frontier models—and what situational awareness means on both sides of the interface.",
    marginNote: "Paired with Plate I: two observers facing the same nocturnal horizon.",
    sampleParagraphs: [
      "Discussions of AI safety often model humans as static evaluators standing outside the system. In practice, every capable tool reshapes how its users formulate questions, check claims, and decide what counts as finished work.",
      "Situational awareness is therefore double-sided: models increasingly recognize the context in which they are tested or deployed, while humans risk losing situational awareness of their own reasoning when verification becomes frictionless delegation. Preserving agency requires interfaces that make disagreement, provenance, and uncertainty first-class.",
    ],
    keyQuestion: "What institutional and interface habits keep human epistemic agency intact as models grow more persuasive?",
  },
];

export const SILICON_JACKETS_ENTRY = {
  org: "SiliconJackets Semiconductor Design Club",
  role: "Digital Design Engineer",
  dates: "Aug\u00A02025 – present",
  location: "Atlanta, GA",
  note: "Decode stage of a 5-stage dual-issue RV32I processor in SystemVerilog; hazard-aware control signals for all 40 base instructions across R/I/S/B/U/J formats.",
};

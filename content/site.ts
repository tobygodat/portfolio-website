/**
 * Everything on the site lives here. Edit this file, not the components.
 * Facts come from the resume, the project repos, Linear and Notion (Nov 2026); keep them true.
 */

export const site = {
  name: "Toby Godat",
  /** The canonical address for link previews; app/sitemap.xml and app/robots.txt repeat it. */
  url: "https://tobygodat.com",
  /** The LinkedIn headline, shown large under the name. */
  headline: "CS + Math @ Georgia Tech | Part-Time SWE @ WWT",
  /** Shown quietly under the headline. */
  place: "Atlanta and St. Louis",
  /** Toby's LinkedIn bio, verbatim and in his lowercase, shown under the place. */
  focus: "right now, i believe ai safety is the most pivotal issue humanity has and ever will face. i'm focused on mechanistic interpretability, CoT monitoring, and how we can build an abundant future that's kind to humans.",
  /** Browser tab and link previews. */
  description:
    "Toby Godat is a software engineer and math & computing student at Georgia Tech, building developer tools and full-stack products.",
  /** Shown in the page footer. */
  updated: "November 2026",
};

export type LinkKind = "github" | "linkedin" | "x" | "mail";

export const links: { kind: LinkKind; label: string; href: string }[] = [
  { kind: "github", label: "github", href: "https://github.com/tobygodat/" },
  { kind: "linkedin", label: "linkedin", href: "https://www.linkedin.com/in/tobygodat/" },
  { kind: "x", label: "x.com", href: "https://x.com/tobygodat" },
  { kind: "mail", label: "email", href: "mailto:tobygodat@gmail.com" },
];

export type Position = {
  role: string;
  /** e.g. "May 2026 – present" */
  dates: string;
  location: string;
};

export type Role = {
  org: string;
  href?: string;
  /** One or more roles at the same place, newest first. */
  positions: Position[];
};

export const experience: Role[] = [
  {
    org: "World Wide Technology",
    href: "https://www.wwt.com/",
    positions: [
      { role: "Software Engineer Intern (part-time)", dates: "Aug\u00A02026 – present", location: "St. Louis, MO" },
      { role: "Software Engineer Intern", dates: "May\u00A02026 – Aug\u00A02026", location: "St. Louis, MO" },
    ],
  },
  {
    org: "Tech Healthcare Consulting @ GT",
    positions: [{ role: "Co-founder & VP", dates: "Aug\u00A02026 – present", location: "Atlanta, GA" }],
  },
];

export type Project = {
  id: "fiada" | "inkling" | "keystone" | "stilltype" | "slsg-id" | "vidarpm";
  name: string;
  /** What it is, in a few words. The tile's only description, so keep it short. */
  kind: string;
  /** When it happened. */
  context: string;
  /** Prize or recognition, shown between the kind and the dates. */
  award?: string;
  /** The dialog's opening paragraph: what it is and who it's for. */
  summary: string;
  /** The dialog's "How it works" paragraph. */
  how: string;
  /** The dialog's "Highlights": numbers and notable details, one short line each. */
  highlights: string[];
  /**
   * A real screenshot for the dialog, at public/projects/<id>-light.avif and <id>-dark.avif (1280px wide).
   * The dialog loads it only when it opens. SLSG ID and vidaRPM have none: one holds real player data, the other is a patient app.
   */
  shot?: { width: number; height: number; alt: string; caption: string };
  stack: string[];
  /** A link, or plain text when there is nothing to link to. */
  links: { label: string; href?: string }[];
};

/** A titled run of tiles: four across on desktop, two on phones, and a group of two splits its desktop row in half. */
export type ProjectGroup = {
  title: string;
  projects: Project[];
};

/** Only the projects with the strongest signal, matching the current resume. Personal projects first, then work done for an organisation. */
export const projectGroups: ProjectGroup[] = [
  {
    title: "Personal projects",
    projects: [
      {
        id: "fiada",
        name: "Fiada",
        kind: "Zoomable codebase map",
        context: "Sep 2026 – Oct 2026",
        award: "1st place, ML/AI + visualization, HackGT 13",
        summary:
          "A zoomable map of a codebase that lights up the files your AI coding agent touches. Circles nest from repository to folder to file to function, and the lines between them are contracts: imports, calls, HTTP requests and shared types, each with the code behind it. I built it with three teammates at HackGT 13 and kept going after; on fiada.tech you sign in with GitHub and get a map of your own.",
        how: "The indexer clones a repo, parses 12 languages with tree-sitter compiled to WebAssembly, and resolves imports, router mounts and URL templates into links, so a generated client's request finds the FastAPI route that serves it. Rules sort each file into a layer and a feature domain, and with your own Anthropic or OpenAI key a model names the domains and places the leftovers, with a reason for each. Claude Code's hooks report every edit, so the map rings what the agent changed, and an MCP server answers its questions from the map.",
        highlights: [
          "Matched 81 of 88 frontend HTTP calls to backend routes in Outline, a knowledge base app, with no wrong matches.",
          "Replacing SVG with Canvas cut mean zoom frame time from about 60 to 17\u00A0ms on a 13K-node Next.js map in benchmarks.",
          "Each link is marked evidenced or inferred, with a confidence and the lines of code behind it; inferred links are dotted.",
        ],
        shot: {
          width: 1280,
          height: 800,
          alt: "Fiada's map of the FastAPI full-stack template. The backend is open down to its routes, items.py is selected with its links drawn darker, and the side panel shows its generated summary, its layer and domain, and the routes it serves.",
          caption: "The FastAPI full-stack template on fiada.tech, from the Fiada README.",
        },
        stack: ["TypeScript", "React", "Fastify", "tree-sitter", "MCP"],
        links: [
          { label: "live app", href: "https://fiada.tech" },
          { label: "github", href: "https://github.com/tobygodat/fiada" },
          { label: "npm", href: "https://www.npmjs.com/package/@fiadatech/agent" },
        ],
      },
      {
        id: "inkling",
        name: "Inkling",
        kind: "Reading and writing app for Mac and iPhone",
        context: "Nov 2026 – present",
        summary:
          "One app for reading and writing: saved articles, newsletters and RSS feeds, a library of EPUBs and text PDFs, and a page where AI on your own Claude, Gemini or ChatGPT key proposes changes you tick or cross one at a time. The AI never changes the draft on its own.",
        how: "The Mac and iPhone apps are SwiftUI over a shared Rust core, bridged with UniFFI. API keys stay in the Keychain, and writing goes only to the provider you picked. Signing in is optional: it turns on sync through a Cloudflare Worker, and an MCP server lets agents read the library and your documents.",
        highlights: [
          "No account or subscription needed: you bring your own AI key.",
          "Each accepted change is one undo step, and rejecting one is as quick as accepting it.",
          "The MCP server's seven tools only read; agents never change your library or drafts.",
        ],
        shot: {
          width: 1280,
          height: 800,
          alt: "Inkling's writing page on the Mac after an AI grammar pass. A bar reads Version 2, Claude, 1 of 3 accepted, with Back to draft and Accept the rest. Each change shows the old word struck out beside the new one with its own tick and cross, and one accepted change says kept, with Undo.",
          caption: "A demo document, with the app's stand-in AI in place of Claude.",
        },
        stack: ["Rust", "SwiftUI", "UniFFI", "Cloudflare Workers", "MCP"],
        links: [{ label: "github", href: "https://github.com/tobygodat/inkling" }],
      },
      {
        id: "keystone",
        name: "Keystone",
        kind: "Native desktop app for coding agents",
        context: "Oct 2026",
        summary:
          "A native desktop app that runs the Claude Code and Codex coding agents side by side through your own installed CLIs, with your own logins and settings. On top of them it adds many sessions at once, an inbox of the ones that need you, one history across both providers, and Git and pull request controls.",
        how: "It's Rust on GPUI, the GPU-drawn UI framework from Zed, pinned to my fork. Sessions live in an append-only SQLite event log, and crash recovery never resends an interrupted request. An MCP server lets one agent launch and steer others across providers. Keystone never holds a credential: commits and pull requests go through your own git and gh.",
        highlights: [
          "Sessions that need you, for an approval, a failed turn or an unread reply, sit above the ones still working.",
          "Each session has its own approval mode, from read only to full access, which Keystone hands to Codex and Claude Code as their own settings.",
          "Replies render as Markdown, with tables, code blocks and copy buttons.",
        ],
        shot: {
          width: 1280,
          height: 682,
          alt: "Keystone's main window. The sidebar lists three sessions under Needs action, two Claude Code and one Codex, and the selected session's reply renders Markdown with inline code, a Rust code block and a table of retry waits.",
          caption: "Sample sessions from Keystone's scripted stand-in agents.",
        },
        stack: ["Rust", "GPUI", "SQLite", "MCP"],
        links: [{ label: "github", href: "https://github.com/tobygodat/keystone" }],
      },
      {
        id: "stilltype",
        name: "Stilltype",
        kind: "Typing practice for touch typists",
        context: "Sep 2026 – present",
        summary:
          "Typing practice for people who already touch type: it finds weak letter pairs, drills them, and retests on text you haven't seen, so any gain is measured on fresh text.",
        how: "A per-person model ranks letter pairs and keys by the time each one costs you, from your misses and from your timing against your own pace. It names a pair only when the evidence supports it, and shows that evidence; otherwise it says so and offers a general drill. Signed in, runs and progress sync through Supabase. There are online races, a daily passage and a beginner path too.",
        highlights: [
          "Rendering only the text near the cursor halved p95 keydown-to-paint latency from 64 to 32\u00A0ms in a Chromium benchmark.",
          "Every recommendation shows the evidence behind it, such as error counts, timing and sample size, and improvement is only claimed on unseen text.",
        ],
        shot: {
          width: 1280,
          height: 401,
          alt: "Stilltype's Train view after two practice runs. The queue's first entry is the letter pair er, and the page names it as the next drill with its cost in words per minute, how often it was missed, how often it comes up, and practice words such as there, under and flower.",
          caption: "Two guest practice runs, typed by a script.",
        },
        stack: ["TypeScript", "React", "Effect", "Supabase", "Cloudflare Workers"],
        links: [{ label: "live app", href: "https://stilltype.tobygodat.workers.dev" }],
      },
    ],
  },
  {
    title: "Built for teams",
    projects: [
      {
        id: "slsg-id",
        name: "SLSG ID",
        kind: "Player ID app for a youth soccer club",
        context: "Nov 2026 – present",
        summary:
          "An installable phone app for St. Louis Scott Gallagher's staff, built to replace the club's separate Glide apps and team spreadsheets. Directors rate players pitchside and plan next season's teams, and coaches see only the teams and groups they're assigned.",
        how: "Ratings work offline: edits wait in a queue and sync to the club's 2026-27 Google Sheets through a Cloudflare Worker, and full evaluations live in Cloudflare KV. The front end is React and Effect, as an installable web app.",
        highlights: [
          "The Missouri boys division alone tracks 2,000+ players in a 165-column Google Sheet.",
          "Coach ratings and evaluations are scoped to each coach's assigned teams and groups.",
        ],
        stack: ["TypeScript", "React", "Effect", "Cloudflare Workers", "Google Sheets API"],
        links: [{ label: "staff-only app" }, { label: "private repo" }],
      },
      {
        id: "vidarpm",
        name: "vidaRPM",
        kind: "Patient monitoring app for Augusta University",
        context: "Aug\u00A02026 – present",
        summary:
          "A Flutter app for iPhone and Android, now in pilot, for Augusta University's vidaRPM program for pregnant and postpartum patients. It replaces the program's Qualtrics surveys and spreadsheets.",
        how: "The backend is Firestore with role-based rules and audit logs kept for six years under a Google Cloud BAA. We build against emulators and synthetic data, with keyless CI/CD.",
        highlights: [
          "I'm the tech lead: I lead a three-person team on 1.5-week sprints and write code alongside them.",
        ],
        stack: ["Flutter", "Firestore", "Google Cloud"],
        links: [{ label: "in pilot" }],
      },
    ],
  },
];

export const education = {
  school: "Georgia Institute of Technology",
  href: "https://www.gatech.edu/",
  degree: "B.S. in Mathematics and Computing",
  dates: "expected May\u00A02028",
  location: "Atlanta, GA",
  detail: "GPA 4.0\u00A0/\u00A04.0",
  coursework: [
    "Data Structures & Algorithms",
    "Machine Learning",
    "Linear Algebra",
    "Applied Combinatorics",
    "Object-Oriented Programming",
  ],
};

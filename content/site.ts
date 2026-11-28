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
  /** What it is, in a few words; leads the card's small line. */
  kind: string;
  /** When it happened. */
  context: string;
  /** Prize or recognition, shown between the kind and the dates. */
  award?: string;
  summary: string;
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
          "A zoomable map of a codebase that lights up the files your AI coding agent touches. It matched 81 of 88 frontend HTTP calls to backend routes in Outline, a knowledge base app, with no wrong matches. Replacing SVG with Canvas cut mean zoom frame time from about 60 to 17\u00A0ms on a 13K-node Next.js map in benchmarks.",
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
          "One app for reading and writing: saved articles, newsletters and RSS feeds, a library of EPUBs and text PDFs, and a page where AI on your own Claude, Gemini or ChatGPT key proposes changes you tick or cross one at a time. A SwiftUI app runs on a shared Rust core through UniFFI, syncs through a Cloudflare Worker, and lets agents read the library over MCP.",
        stack: ["Rust", "SwiftUI", "UniFFI", "Cloudflare Workers", "MCP"],
        links: [{ label: "github", href: "https://github.com/tobygodat/inkling" }],
      },
      {
        id: "keystone",
        name: "Keystone",
        kind: "Native desktop app for coding agents",
        context: "Oct 2026",
        summary:
          "A native desktop app that runs the Claude Code and Codex coding agents through your installed CLIs. Sessions live in an append-only SQLite event log, and crash recovery never resends an interrupted request. An MCP server lets one agent launch and steer others across providers.",
        stack: ["Rust", "GPUI", "SQLite", "MCP"],
        links: [{ label: "private repo" }],
      },
      {
        id: "stilltype",
        name: "Stilltype",
        kind: "Typing practice for touch typists",
        context: "Sep 2026 – present",
        summary:
          "Typing practice for people who already touch type: it finds weak letter pairs, drills them, and retests on text you haven't seen. Rendering only the text near the cursor halved p95 keydown-to-paint latency from 64 to 32\u00A0ms in a Chromium benchmark.",
        stack: ["JavaScript", "PostgreSQL", "Cloudflare Workers"],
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
          "An installable phone app for St. Louis Scott Gallagher's staff, built to replace the club's separate Glide apps and team spreadsheets; the Missouri boys division alone tracks 2,000+ players in a 165-column Google Sheet. Directors rate players pitchside and plan next season's teams, and coaches see only the teams they're assigned. Ratings work offline and sync to the club's Google Sheets through a Cloudflare Worker, and full evaluations live in Cloudflare KV.",
        stack: ["TypeScript", "React", "Effect", "Cloudflare Workers", "Google Sheets API"],
        links: [{ label: "staff-only app" }, { label: "private repo" }],
      },
      {
        id: "vidarpm",
        name: "vidaRPM",
        kind: "Patient monitoring app for Augusta University",
        context: "Aug\u00A02026 – present",
        summary:
          "A Flutter app for iPhone and Android, now in pilot, for Augusta University's vidaRPM program for pregnant and postpartum patients. It replaces the program's Qualtrics surveys and spreadsheets. I'm the tech lead: I lead a three-person team on 1.5-week sprints and write code alongside them. The backend is Firestore with role-based rules and audit logs kept for six years under a Google Cloud BAA, and we build against emulators and synthetic data with keyless CI/CD.",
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

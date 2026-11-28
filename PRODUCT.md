# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js / React (user's choice). Static export is fine; no server features required. Deployed to Cloudflare Workers via OpenNext (wrangler.jsonc, open-next.config.ts).

## Users

Recruiters, hiring managers, and engineers who land here from Toby's GitHub, LinkedIn, or resume link. They arrive with a specific question: "who is this person, what have they actually built, and are they worth a conversation?" They skim on a laptop, sometimes on a phone from a LinkedIn tap. A second audience is friends and peers who want the personal side.

## Product Purpose

A personal portfolio for Toby Godat: a single-page site that introduces Toby, shows real experience and projects, and points visitors to GitHub, LinkedIn, email, and the resume. Success is a visitor forming a clear, favorable picture in under a minute and clicking through to one of those destinations.

## Positioning

Toby is a math-and-computing student who ships full-stack products end to end and also works below the software stack (RTL processor design in SystemVerilog). The site should read as a builder's page in a personal, casual voice, in the spirit of andrewvu.me: friendly, first person, more "here's what I'm into" than "candidate profile". The user asked for the same spirit as that reference with a distinct identity, not a copy.

## Operating Context

Linked from resume, GitHub profile, and LinkedIn. Read once, quickly. Updated by Toby by hand a few times a year (new role, new project), so content must live in plain data files that are easy to edit.

## Capabilities and Constraints

- Sections confirmed (revised Nov 10 2026): a hero with Toby's name, LinkedIn headline and places, then Projects, Work, and School from the resume, all on one page. The page has no photo slot. Fun extras were offered and then dropped by Toby ("leave them out for now").
- Links confirmed: GitHub https://github.com/tobygodat/, LinkedIn https://www.linkedin.com/in/tobygodat/, X https://x.com/tobygodat, email tobygodat@gmail.com. The resume PDF and the per-role bullet points were removed from the site at Toby's request (Sep 17 2026); roles show org, title, dates, and location only.
- Phone number from the resume must NOT appear on the site.
- Fiada's first link is its live app, fiada.tech (restored Nov 28 2026 once the site was back up).
- Dark mode is welcome (the reference has it) but not required.
- No CMS, no backend, no analytics required.
- Link previews (Nov 28 2026): the canonical address is https://tobygodat.com. The page sets og and twitter tags (summary_large_image) with a static 1200×630 image, and serves a static sitemap.xml and robots.txt. Cloudflare's managed robots.txt prepends its content-signal comments in front of the origin's file on the live site; the origin file only allows everything and names the sitemap.

## Brand Commitments

- Name shown: Toby Godat.
- Voice: casual, first person, lowercase-friendly, like andrewvu.me. Not corporate.
- Reference the user liked at the start: https://andrewvu.me/ (single column, dark mode toggle). Binding as spirit only; its boxed sections and chip buttons were dropped on Sep 17 2026.
- Hobbies (philosophy, reading, discussing things with people) are confirmed facts but Toby chose to leave them off the site for now.
- Structure (revised Nov 10 2026): one page at `/` with the hero, projects, then work and school side by side; `/projects`, `/experience`, and `/education` redirect to `#projects`, `#work`, and `#school`. The earlier Linux home-directory routes, tree nav, and typed shell session were removed.
- Visual direction (Nov 10 2026): Toby picked a single-column, name-first page from a design canvas, set in Inter, with a light theme and a soft dark theme and a teal accent; it replaced the two-panel sidebar page. See DESIGN.md.
- The hero line under the name is Toby's LinkedIn headline, verbatim: "CS + Math @ Georgia Tech | Part-Time SWE @ WWT". The quiet line under it is "Atlanta and St. Louis". The earlier About paragraphs are gone.
- AI-safety line, under the place line: Toby's LinkedIn bio, copied verbatim in his lowercase at his request on Nov 28 2026 ("copy what i said directly as an add-on to my linkedin bio"): "right now, i believe ai safety is the most pivotal issue humanity has and ever will face. i'm focused on mechanistic interpretability, CoT monitoring, and how we can build an abundant future that's kind to humans." The only edit is dropping a doubled "issue" ("humanity issue has"). It replaces the earlier dictated and Notion-sourced lines. Keep his lowercase and "CoT".

## Evidence on Hand

Source: resume at C:\Users\tobyg\Downloads\Career\Resumes\tobygodat_resume_final_v3.pdf (Sep 13, 2026). All facts below are from it.

Education: Georgia Institute of Technology, Atlanta, GA. B.S. in Mathematics and Computing, GPA 4.0/4.0, expected May 2028. Relevant coursework (resume): Data Structures & Algorithms, Linear Algebra, Object-Oriented Programming, Applied Combinatorics, Machine Learning, Foundations of Math and Computing, Second Course in Linear Algebra; the site lists the first five.

Experience:
- World Wide Technology, St. Louis, MO. Software Engineer Intern, May 2026 – Present (part-time since Aug 2026). Migrated Sales Admin app from AngularJS/Grails to Vue 3/Node.js across 11 business modules; cut median response time across 50+ Node REST endpoints from 340 ms to 100 ms via Oracle connection pooling and SQL optimization; built AI-assisted dev workflow with Claude Code and legacy-parity agents for regression testing and PR validation (est. 22% less migration/triage time).
- SiliconJackets Semiconductor Design Club, Atlanta, GA. Digital Design Engineer, Aug 2025 – Present. Decode stage of a 5-stage dual-issue RV32I processor in SystemVerilog; hazard-aware control signals for all 40 base instructions across R/I/S/B/U/J formats.
- Tech Healthcare Consulting @ GT, Atlanta, GA. Project Manager on the resume, Aug 2026 – Present; Toby gave his title on Nov 28 2026 as "cofounder, vp, tech lead for vidarpm", so the Work row reads "Co-founder & VP" and "tech lead" sits on the vidaRPM tile. Flutter iOS/Android app for Augusta University vidaRPM (pregnant and postpartum patients), replacing Qualtrics + spreadsheets; Firestore backend with role-based rules and six-year audit-log retention under a Google Cloud BAA; leads a 3-person team on 1.5-week sprints with emulators, synthetic data, keyless CI/CD.

Projects:
- Baskr, UC Berkeley AI Hackathon 2026, Jun 2026. Python, FastAPI, React, TypeScript, Redis, Docker, Vercel. Agentic research platform built in 36 hours by 3 people; OpenAI embeddings + Redis vector search + Claude classify papers against persistent lab memory; 6-source Redis Streams pipeline; 350+ automated tests.
- CartWatch, HackGT 12, Sep 2025. React, Python, AWS Amplify, Cloud Firestore. Financial insights app + Chrome extension in 36 hours, 4-person team; P10/P50/P90 balance projections from 1,000-run Monte Carlo simulations on Capital One Nessie API data.
- orbitOS, Sep 2026. React, TypeScript, Python, Supabase. Deployed productivity app: editable weekly Google Calendar view + in-app Google Drive PDF reader; Supabase Postgres + Vercel serverless.

Projects added Nov 28 2026 (not on the resume; sources named per fact):
- Inkling, Nov 2026 – present. Reading and writing app for Mac and iPhone: saved articles (the Worker files them in the Queue), newsletters and RSS feeds (the Inbox), a Library of EPUBs and PDFs with selectable text (scanned PDFs are refused), and a writing page where bring-your-own-key AI (Claude, Gemini, ChatGPT) proposes changes accepted or rejected one at a time. Native SwiftUI app over a Rust core through UniFFI (ADR 0007), a Cloudflare Worker for sync, an MCP server for agents. Sources: github.com/tobygodat/inkling (public; README, PRODUCT.md, docs/ARCHITECTURE.md), Linear project Inkling (started Nov 11 2026), Notion eudaimonia/projects/inkling. "Inkling" is a working name.
- SLSG ID, Nov 2026 – present. Installable phone PWA for St. Louis Scott Gallagher staff: pitchside ratings, coach ratings and evaluations scoped to each coach's assigned teams and groups, 2027/28 team builder, offline edit queue. Ratings and team plans sync to the club's 2026-27 Google Sheets through a Cloudflare Worker; full evaluations live in Cloudflare KV. The 2,000+ players and the 165-column sheet are the MO Boys division's numbers from TOB-552, which Toby wrote. The open PR #1 widens the app to all four divisions and calls it a replacement for 14 Glide apps, so the card says only "separate Glide apps" and "built to replace" until it ships. Stack from the repo README: React, Effect, TypeScript, Vite, Cloudflare Workers. The repo (tobygodat/slsg-migration) is private and slsg.tobygodat.com sits behind Cloudflare Access, so the card shows "staff-only app" and "private repo" as plain text. Sources: Linear project SLSG ID and TOB-552, Notion eudaimonia/projects/SLSG spreadsheet migration.

- vidaRPM, Aug 2026 – present (Tech Healthcare Consulting @ GT). The resume's Tech HC facts above, plus Toby's answers on Nov 28 2026 (TOB-568): Augusta University and vidaRPM may be named publicly, the app is in pilot, he is tech lead, and he "led and wrote code". The tile shows "in pilot" as plain text with no link, and its drawing is a demo check-in with no real patient data. It claims no user numbers or outcomes.

Project groups (Nov 28 2026, TOB-568): the projects split into "Personal projects" (Fiada, Inkling, Keystone, Stilltype) and "Built for teams" (SLSG ID, vidaRPM), Toby's option A. The groups are data in `content/site.ts` (`projectGroups`). The team group is not called "AI consulting", since neither project ships an AI feature.

Brief tiles, deep dialogs (Nov 28 2026, TOB-572). Toby: "keep the blurb on the homepage simple and brief, and when clicked on it can go in depth." A tile shows only the project's kind; the dialog holds a summary, "How it works" and "Highlights". Sources for the dialog copy, beyond the facts above:
- Fiada: the repo README (tree-sitter in WebAssembly for 12 languages, router mounts and URL templates, layers and domains, bring-your-own Anthropic or OpenAI key, Claude Code hooks and MCP read tools, evidenced and inferred links) and Notion eudaimonia/projects/fiada (the HackGT team of four; Toby owns it now).
- Inkling: README, PRODUCT.md (the AI never changes the draft on its own; keys in the Keychain; optional sign-in), AGENTS.md and ADR 0007 (SwiftUI over the Rust core), docs/ARCHITECTURE.md (the MCP server's seven read-only tools; each accepted change is one undo step).
- Keystone: README and PRODUCT.md (own CLIs and logins, the attention inbox, approval modes, Markdown replies, git and gh, never holds a credential) and Notion eudaimonia/projects/keystone (public MIT repo, the tGPUI fork, the SQLite event log, crash recovery). The repo is public, so the tile links to it.
- Stilltype: README and PRODUCT.md (the play, find, drill and fresh-retest loop; the per-person learner that names a pair only on its evidence; Supabase sync; online races, the daily passage and the beginner path; the stack: React, TypeScript, Effect, Supabase, served from Cloudflare Workers) and docs/verification/2026-09-22-latency.md (64 to 32 ms).
- SLSG ID and vidaRPM: only the facts above, regrouped; no new claims about usage or outcomes.

Dialog screenshots (Nov 28 2026, TOB-572), each with no personal data:
- Fiada: `docs/screenshots/map-light.png` and `map-dark.png` from the Fiada repo, the public FastAPI full-stack template on fiada.tech. Its sidebar shows Toby's public GitHub handle and repo names.
- Inkling: the native SwiftUI Mac app rendered by the repo's snapshot suite (`apple/snap.sh mac`) on Toby's Mac, with a temporary data folder, the repo's demo seed and `INKLING_FAKE_AI=1`. The caption says the AI is a stand-in.
- Keystone: a debug build on Toby's Mac with scratch state, empty provider homes and the repo's scripted fake providers; the reply text is sample text. The composer, whose model chip names the fake provider, is cropped out, and the caption says the sessions are samples.
- Stilltype: the live app as a guest, after two 50-word runs typed by a script, on the Train view that names the pair it found. The caption says so.
- SLSG ID and vidaRPM get no screenshot: one holds real player data, the other is a patient app. Their dialogs keep the drawing.

Skills: Java, Python, TypeScript/JavaScript, SQL, C, HTML/CSS, SystemVerilog. React, Vue.js, AngularJS, Node.js, Grails, FastAPI. Git, Docker, GitHub Actions, Codefresh, AWS Amplify, Cloud Firestore, Vercel, Render.

Absences (must not be fabricated): no photo supplied (the page has no photo slot); orbitOS repo is https://github.com/tobygodat/tobiOS (from local git remote); Baskr and CartWatch repo URLs unconfirmed; hobbies confirmed by Toby: philosophy, reading, discussing things with people (specific books, thinkers, or reading-group details NOT supplied; any named titles in fun-extras are labeled placeholders for Toby to replace); no motto, music, or travel facts supplied; no testimonials, press, or metrics beyond the resume.

## Product Principles

- Real work first: every experience and project entry is a resume fact, stated plainly, with numbers where the resume has them.
- Personal, not corporate: first-person voice, small jokes allowed, no buzzword bios.
- One page, one scroll: everything findable within seconds; links to GitHub, LinkedIn, email, resume always within reach.
- Easy to keep alive: content in editable data files so the site does not rot after the next internship.
- Fast and light: static, no tracking, works on a phone from a LinkedIn tap.

## Accessibility & Inclusion

Standard web accessibility: keyboard-navigable links, sufficient contrast in both themes, reduced-motion respected. No product-specific requirement beyond that.

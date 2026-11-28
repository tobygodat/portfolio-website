---
name: verify-portfolio
description: Prove a change to tobygodat.com, this repo's one-page Next.js site on Cloudflare Workers. Builds the OpenNext worker, serves it locally, and drives the home page with agent-browser in light and dark at 1280px and 390px, with PASS/FAIL checks and screenshots. Use before you open or update a PR that changes the page, its content, or the worker build.
---

# Verify the portfolio site

This proves the real artifact: the OpenNext worker that deploys, served by wrangler, not `next dev`. A full run takes about two minutes.

## Launch

Run these from the repo root. If `agent-browser` is missing, run `npm i -g agent-browser`, then `agent-browser install` if it has no Chrome.

1. Build with `npx opennextjs-cloudflare build` (Capy Setup command `build-worker`). It must exit 0, and its route table must list `○ /`, which means the page is static.
2. Serve with `npx opennextjs-cloudflare preview --port 8787` as a long-running process. It is ready when it logs `Ready on http://localhost:8787`. The Capy Setup command `preview-worker` does steps 1 and 2 in one; launch it detached.

If port 8787 already answers and you did not start that process, serve on another port and pass that URL to the check. Do not drive a preview that someone else started.

## Doctor and drive

```sh
.claude/skills/verify-portfolio/check.sh [url] [evidence dir]   # defaults: http://localhost:8787, .verify/<timestamp>
```

The script starts with a doctor. `/` must return 200 with `x-nextjs-prerender: 1` and `x-opennext-cache: HIT`, which proves it comes from the prerendered cache, and the page must carry this checkout's `.next/BUILD_ID`. If any of these fail, the preview is stale or belongs to someone else, so the script stops.

Then it drives the page in light and dark, at 1280×800 and 390×844, and runs the checks listed in [features/](features/README.md). Each check prints `PASS` or `FAIL` with what it saw. The script exits 1 if any check fails.

A change the script does not reach, such as a new section, a hover, or motion, still needs its own drive. Add a check for it to `check.sh` and a line to its feature file, so the next run covers it too.

## Evidence

The evidence directory holds `check.log` with every result, `index.html` as served, a full-page PNG for each theme and width, and a PNG of each open dialog. `.verify/` is gitignored. In a PR's Verification section, give the pass count and any failures, and attach the screenshots that show the change.

## Cleanup

`check.sh` closes its own browser session. Stop the preview that you started: on Capy, cancel its detached operation; elsewhere, kill the pid that you launched it with, which also stops its `workerd` child. Never stop processes by name. Keep `.verify/`.

---
name: Toby Godat
description: A narrow, centred, name-first column in Inter, with a wider grid of project tiles in two groups with drawn ASCII art, a light theme and a soft dark theme, and one teal accent.
colors:
  ground-light: "#fafaf9"
  card-light: "#ffffff"
  well-light: "#f4f4f5"
  chip-light: "#f1f1f2"
  border-light: "#e4e4e7"
  outline-light: "#d4d4d8"
  ink-light: "#111113"
  body-light: "#3f3f46"
  nav-light: "#52525b"
  muted-light: "#6b6b73"
  quiet-light: "#71717a"
  dim-light: "#a1a1aa"
  faint-light: "#c4c4c8"
  underline-light: "#c4c4c8"
  accent-light: "#0f766e"
  on-ink-light: "#ffffff"
  ground-dark: "#1c1c1f"
  card-dark: "#242428"
  well-dark: "#202024"
  chip-dark: "#2c2c31"
  border-dark: "#303035"
  outline-dark: "#3a3a40"
  ink-dark: "#ececea"
  body-dark: "#b9b9b4"
  nav-dark: "#b9b9b4"
  muted-dark: "#8f8f8a"
  quiet-dark: "#8f8f8a"
  dim-dark: "#6a6a6f"
  faint-dark: "#4a4a50"
  underline-dark: "#5a5a60"
  accent-dark: "#6cc7ad"
  on-ink-dark: "#1c1c1f"
typography:
  sans: "Inter through next/font with the optical size axis, features cv11 and ss01"
  mono: "JetBrains Mono 2.304, cut to the drawings' glyphs and loaded through next/font/local, for the scene and the project drawings"
  name: { fontSize: "52px, down to 40px on phones", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.045em" }
  headline: { fontSize: "19px", fontWeight: 500, lineHeight: 1.4, letterSpacing: "-0.02em" }
  section: { fontSize: "26px", fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.035em" }
  group-title: { fontSize: "14px", fontWeight: 500, color: "muted" }
  tile-name: { fontSize: "16px, 15px on phones", fontWeight: 600, letterSpacing: "-0.015em" }
  dialog-title: { fontSize: "20px", fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.03em" }
  column-title: { fontSize: "22px", fontWeight: 600, letterSpacing: "-0.03em" }
  entry-title: { fontSize: "16px", fontWeight: 600, letterSpacing: "-0.015em" }
  body: { fontSize: "16px", fontWeight: 400, lineHeight: 1.6 }
  summary: { fontSize: "15px", lineHeight: 1.7, letterSpacing: "-0.011em" }
  dialog-heading: { fontSize: "14px", fontWeight: 600, color: "ink" }
  small: "14px nav, buttons and entry rows, 13px kicker, footer and chips"
  scene: { fontSize: "13px", lineHeight: "16px" }
spacing:
  page: "640px max, centred, 24px side gutter, 16px below 640px"
  projects: "960px max, centred, so the grid is wider than the column"
  page-top: "32px, 16px below 640px"
  page-bottom: "56px"
  between-blocks: "88px, 64px below 640px"
  hero-gap: "40px between the text and the scene"
  card-radius: "14px"
  drawing: "spans the top of the tile in a 132px well, 116px on phones; 200px tall at least in the dialog"
  scene: "320px tall band, as wide as the column"
---

# Design

This records how the page looks today. It is a reference, not a rulebook. When the page changes on purpose, update this file to match.

## Layout

One centred column, up to 640px wide, with empty space on both sides. Everything stacks, in this order:

1. A header row. Section links (projects, work, school) sit on the left and contact links (github, linkedin, x.com, email) on the right. Each link has 12px of block padding so the tap target is about 48px tall.
2. The hero. Toby's name, his LinkedIn headline, "Atlanta and St. Louis" in muted grey, Toby's LinkedIn bio about AI safety in body colour, kept in his lowercase, then two pill buttons, "Reach out" (email) and "See projects". The framed sky scene sits below as a band.
3. "Things I've built", the one block wider than the column: up to 960px, centred, so all six projects and their drawings fit in one 1280×800 screen. The projects come in two groups, each under a small muted heading: "Personal projects" (Fiada, Inkling, Keystone, Stilltype) four across in one row, then "Built for teams" (SLSG ID, vidaRPM), where a group of two splits its row in half. So every row is full and no tile spans columns. Below 860px the tiles go two across, since four across would shrink the drawings under 10px. A tile has its drawing on a grey well across the top, then the name, the kind, the award if any, and the project's links. The kind is the tile's only description, a few plain words, so the grid stays quick to scan. The whole tile is a button that opens a dialog, 680px wide, that goes in depth: a real screenshot of the app on the grey well, with a one-line muted caption saying where it came from (or the full drawing, for SLSG ID and vidaRPM), the kind, award and dates, the title, a summary paragraph, "How it works" and "Highlights" under small ink headings (14px, 600), the stack chips and the links. The links on a tile sit above that button, so they open without the dialog. The dialog takes focus, closes on Esc, the close button or a click on the backdrop, gives focus back to the tile, scrolls inside itself when it is taller than the screen, and holds the page still while open. It rises in over 180ms, or appears at once with reduced motion.
4. Work, then School, below a hairline. A role shows its location once when consecutive positions share it.
5. A footer with the last-updated date and the theme pill.

A tile's drawing shrinks to fit its widest line, using the well's width in container query units and the line's character count (`--cols` on each drawing), so it is never clipped and stays centred. It is capped at 12px (14px for Fiada's dots), the size most drawings show at on a desktop. The size leaves 1px per column spare, because Chromium on Linux rounds each glyph to a whole pixel.

The screenshots are 1280px-wide AVIFs in `public/projects/`, one for each theme (`<id>-light.avif`, `<id>-dark.avif`), 11 to 63 KB each. The dialog picks the one for the theme in use when it opens and renders the image only while open, so the first page load fetches none of them. They have a 1px border and 8px corners, and over a screenshot the close button sits on a card-coloured circle so it never lands on busy pixels.

Copy lives in `content/site.ts`, and the project groups are its `projectGroups` list. Each project's drawing comes from the registry in `components/thumbnails.tsx`, keyed by project id, so a project without a drawing fails to compile.

## Type

Inter carries everything readable. The name is the largest thing on the page, so a skimmer reads it first, then the headline at 19px and 500. Section titles are 26px and 600, and project names are 20px. Body text is 16px, summaries are 15px with a looser 1.7 line height, and dates, kickers and coursework are muted.

JetBrains Mono is only for drawings: the scene and the project thumbnails. The site loads its own cut of JetBrains Mono 2.304, `app/fonts/jetbrains-mono-drawings.woff2` (about 10 KB): printable ASCII plus the box-drawing, dot, arrow and check glyphs the drawings use, weights 300 to 500, with no ligatures, and its SIL Open Font License beside it in `app/fonts/OFL.txt`. Google's Latin subset has none of those glyphs, and next/font's default fallback is a size-adjusted Arial, so they used to render proportional and broke the columns, worst in Safari. The font has no fallback adjustment, so a glyph it lacks falls to the system monospace face. Every row of every drawing now measures exactly its character count times the advance in Chromium and WebKit. The font has no ↺, so Keystone's recovery line uses ↩.

A drawing that needs a new glyph needs a new cut. Take `fonts/variable/JetBrainsMono[wght].ttf` from the 2.304 release and run fontTools:

```sh
fonttools varLib.instancer "JetBrainsMono[wght].ttf" wght=300:500 -o jbm.ttf
pyftsubset jbm.ttf --unicodes=U+0020-007E --text="·→↩∘─│┌┐└┘├┤○●✓✗" --layout-features='' \
  --no-hinting --desubroutinize --flavor=woff2 --output-file=app/fonts/jetbrains-mono-drawings.woff2
```

Tile notes never wrap: Chromium on Linux rounds each glyph to a whole pixel, which can make a note a few pixels wider than the width the tile sized it for.

## Colour

Each theme is one table of tokens on `:root[data-theme="light"]` and `:root[data-theme="dark"]` in `app/globals.css`. Components use the tokens only. Light is a warm off-white ground with white cards. Soft dark is a charcoal ground with lifted charcoal cards, kept off pure black. The values are in the front matter above.

A script in the document head applies the saved theme or, without one, the system preference, before paint. The footer pill swaps it, saves the choice, and the swap is instant. The browser chrome colour follows the two grounds.

Teal is the accent. It marks what reacts to you: links and nav turn teal on hover, the filled button turns teal on hover, and focus rings are teal. Drawing text is muted grey, which keeps 4.5:1 on the grey well in both themes. The quiet parts, Fiada's scattered dots and Stilltype's untyped words, are set in a light weight (300) rather than a fainter grey, so the drawings stay soft without failing contrast. In the drawings teal marks the one thing to look at: the lit path in Fiada's map, the change Inkling's writer keeps, the rating SLSG ID just took, the check-in vidaRPM just saved, Keystone's recovery lines, Stilltype's weak pairs and caret, and the bird. Nothing else on the page is teal.

## Sky scene

The band under the hero holds an ASCII scene in JetBrains Mono at 13px on 16px lines. The drawing is 50 characters wide and is centred in the band, so the sky, wire and pole stay together however wide the column is. Two clouds and a far-off bird drift slowly along the top, a telephone wire sags from the left edge to a pole on the right, a cat sits under the wire, and a bird lives on the wire. The clouds, wire and pole are faint, the far bird is dim, the cat is quiet grey, and the bird is teal so the eye finds it. The scene is decoration. It is hidden from assistive tech, never focusable, and takes no clicks except a hover on the bird.

The bird rests on the wire, wanders the open sky between the wire and the clouds, changes course every few seconds, and after 9 to 16 seconds glides down to land on one of two spots on the wire or on top of the pole. It rests 4 to 9 seconds and takes off again. Hovering a resting bird startles it into flight. The cat's eyes follow the bird, and it dozes once the bird settles.

One clock ticks 8 times a second and drives the wing frames, the drift, and every move, using `transform` only. The bird's behaviour is a small state machine (perched, takeoff, flying, landing) advanced by a pure step function. Character width is measured from the rendered ground, and measured again when the web font swaps in, so perches line up with the wire in any font. The bird is clamped by the width of the glyph it is showing, so it never leaves the frame.

The clock stops while the tab is hidden or the scene is off screen. With reduced motion the scene is a still picture of the bird resting on the wire, which is also what the server renders. Turning reduced motion on mid-flight puts the bird straight back on the wire.

## Link previews

A shared link shows `app/opengraph-image.png`, 1200×630 on the light ground: the name in Inter 700, the headline, the place in muted grey, `tobygodat.com` in teal, and the wire, the pole, the cat and the teal bird from the sky scene in JetBrains Mono at the bottom right. It is a static file, so the Worker serves it like any other asset. Its source is `docs/og-image.html`: open it in a browser at 1200×630, screenshot it over the PNG, and update `app/opengraph-image.alt.txt` when the headline or place changes.

## Phones

Below 640px the scene is hidden so the projects come sooner, the side gutter is 16px, and the gap between blocks drops to 64px. The header links drop to 13px with 10px gaps, so all seven stay on one row down to a 375px phone; narrower screens wrap them to a second row. The name scales down to 40px. At 390px wide nothing scrolls sideways. The project grid is two across, so each group fills whole rows (two rows, then one) and all six tiles fit in one 390×844 screen after "See projects". Phone tiles show the drawing, the name, the kind and the award; the links move to the dialog. In the 2-across tiles the drawings shrink to about 8 to 11px, and Stilltype drops its latency note, which the dialog's highlights still give. The scene is also hidden in any window under 560px tall, such as a landscape phone, where the square would push the projects a full screen down.

## What was dropped

The two-panel sidebar page is gone: the sticky sidebar, its section scroll-spy, the blue accent, Schibsted Grotesk, and the About paragraphs. So is the 1280px spread with the scene beside the name and drawings beside the text.

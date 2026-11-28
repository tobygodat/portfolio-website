---
name: Toby Godat
description: A narrow, centred, name-first column in Inter, with a 2-column project grid of animated ASCII art, a day/night sky scene, light and soft dark themes, and one teal accent.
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
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(40px, 11vw, 52px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.02em"
  section:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  column:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.03em"
  dialog:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  summary:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "-0.011em"
  small:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.4
  hint:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "16px"
rounded:
  focus: "4px"
  media: "8px"
  card: "14px"
  pill: "999px"
spacing:
  page: "640px"
  projects: "820px"
  gutter: "24px"
  gutter-mobile: "16px"
  section-gap: "64px"
  section-gap-mobile: "52px"
  hero-gap: "28px"
components:
  button-fill:
    backgroundColor: "{colors.ink-light}"
    textColor: "{colors.on-ink-light}"
    rounded: "{rounded.pill}"
    padding: "11px 20px"
  button-fill-hover:
    backgroundColor: "{colors.accent-light}"
    textColor: "{colors.on-ink-light}"
  button-line:
    backgroundColor: "{colors.ground-light}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.pill}"
    padding: "10px 19px"
  theme-toggle:
    backgroundColor: "{colors.card-light}"
    textColor: "{colors.nav-light}"
    rounded: "{rounded.pill}"
    padding: "7px 11px"
  tile:
    backgroundColor: "{colors.card-light}"
    textColor: "{colors.body-light}"
    rounded: "{rounded.card}"
    padding: "14px 18px 16px"
  tile-well:
    backgroundColor: "{colors.well-light}"
    textColor: "{colors.muted-light}"
    height: "152px"
    padding: "12px 14px"
  chip:
    backgroundColor: "{colors.chip-light}"
    textColor: "{colors.body-light}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  sheet:
    backgroundColor: "{colors.card-light}"
    textColor: "{colors.body-light}"
    rounded: "{rounded.card}"
    width: "680px"
---

# Design System: Toby Godat

## Overview

A single-page personal portfolio with a narrow, centred `640px` reading column in Inter, an `820px` two-column project grid with drawn monospace ASCII art, an interactive day/night sky scene, and one teal accent. Light mode uses a warm stone ground with white cards; dark mode uses a soft charcoal ground with lifted charcoal cards.

## Colors

Tokens live on `:root[data-theme="light"]` and `:root[data-theme="dark"]` in `app/globals.css`. Components consume CSS tokens only. A blocking head script in `app/layout.tsx` sets `data-theme` before paint from `localStorage` or the system preference.

**The Single-Accent Rule.** Teal marks only interactive feedback (link and button hovers, focus rings), active "present" role dots, and one focal element inside each ASCII drawing (the bird, Fiada's path, Inkling's kept edit, Keystone's recovery lines, Stilltype's weak pairs and caret, SLSG ID's rating, and vidaRPM's saved check-in).

Drawing text stays in `--muted` to keep at least 4.5:1 contrast on `--well` in both themes. Quiet background glyphs use weight `300` instead of lower contrast.

## Typography

- **Sans.** Inter loads via Next.js Google Fonts with optical sizing (`opsz`) and features `cv11` and `ss01`. Dates and dialog counts use `tabular-nums`.
- **Mono.** A 10 KB subset of JetBrains Mono 2.304 (`app/fonts/jetbrains-mono-drawings.woff2`, license in `app/fonts/OFL.txt`) loads via the Next.js local font loader with `adjustFontFallback: false`. Only the sky scene and project drawings use it.

If a drawing needs a glyph outside `U+0020-007E` plus `·→↩∘─│┌┐└┘├┤○●✓✗`, re-subset the upstream JetBrains Mono 2.304 variable font with `fonttools varLib.instancer` (`wght=300:500`) and `pyftsubset --unicodes=U+0020-007E --text="..." --layout-features='' --no-hinting --desubroutinize --flavor=woff2 --output-file=app/fonts/jetbrains-mono-drawings.woff2`.

## Layout

- **Spine.** The header, hero, sky scene, work and school history, and footer share a `640px` centred column with a `24px` gutter (`16px` below `640px`).
- **Projects grid.** The projects block widens to `820px` centred with a two-column grid (`repeat(2, minmax(0, 1fr))`) for Personal projects (2x2) and Built for teams (2x1), collapsing to one column below `600px`.
- **Fold and rhythm.** Section gaps are `64px` (`52px` on phones). The sky scene is `224px` tall on desktop, shrinks to a `112px` horizon strip below `640px`, and hides below `460px` viewport height so "Things I've built" stays reachable above the fold on laptops.
- **Link previews.** `app/opengraph-image.png` (1200x630) renders from `docs/og-image.html`, with alt text in `app/opengraph-image.alt.txt`.

## Elevation & Depth

**The Border-Only Rule.** Cards, wells, pills, and dialogs separate levels through tonal surfaces (`--ground`, `--well`, `--card`, `--chip`) and `1px` borders (`--border`, shifting to `--outline` or `--accent` on hover) instead of drop shadows.

## Shapes

Cards, the sky scene, and the project dialog use `14px` corners (`--radius`). Screenshots inside dialogs use `8px` corners with a `1px` border. Action buttons, stack chips, and the theme toggle use full pills (`999px`).

## Components

### Header and theme toggle
Section links (`projects`, `work`, `school`) sit on the left. External links (`github`, `linkedin`, `x.com`, `email`) and `ThemeToggle` (`components/ThemeToggle.tsx`, a 14px SVG sun or moon icon with a text label) sit on the right. Swapping themes rotates the incoming icon in over `200ms`.

### Hero buttons
The hero has a filled primary pill (`Reach out`, `--ink` shifting to `--accent` on hover) and an outlined secondary pill (`See projects`, `--outline` shifting to `--accent` on hover). Both press to `scale(0.97)` on `:active`. On first load, hero elements stagger in over `260ms` (`35ms` steps) without blocking interaction.

### Sky scene
`components/SkyScene.tsx` renders a `50ch` centred ASCII scene driven by an 8 Hz state machine (`perched`, `takeoff`, `flying`, `landing`) using `transform` only. Light mode shows drifting clouds, a far bird, and a breathing ASCII sun. Dark mode crossfades over `260ms` to twinkling stars, a crescent moon, and sleepy cat `z Z`. Clicking the sky drops a teal crumb (`∘`) and calls the bird; wire landings dip the wire by `1.5px` to `2px`; petting the cat perks it up `1.5px`. The clock stops when the scene is off-screen, the tab is hidden, or `prefers-reduced-motion` is on.

### Project tiles and ASCII wells
`components/ProjectGrid.tsx` pairs each project in `content/site.ts` with a compile-checked ASCII drawing in `components/thumbnails.tsx`. Wells (`152px` tall, `136px` on phones) size art with container query units (`--cols`) so lines do not clip. Hovering or focusing a tile lifts it `2px`, turns `details →` teal, and starts that project's hover animation when motion is allowed.

### Project dialog
The native `<dialog>` (`680px` max width) opens and closes over `200ms` with `@starting-style` and `allow-discrete`, matching its backdrop curve and falling back to a `160ms` opacity fade under reduced motion. It shows theme-matched AVIF screenshots from `public/projects/` (loaded only when open) or the live ASCII drawing for private and pilot apps, followed by summary, "How it works", highlights, stack chips, links, and a Prev/Next project bar (`ArrowLeft` and `ArrowRight` switch immediately without animation).

### History and footer
Work and School stack under a `1px` hairline with `tabular-nums` right-aligned dates and a `6px` teal dot on `"present"` roles. The footer shows the last-updated date and a `back to top ↑` link.

## Do's and Don'ts

### Do
- **Do** keep all site copy in `content/site.ts` and register every project drawing in `components/thumbnails.tsx`.
- **Do** keep opacity transitions under `prefers-reduced-motion: reduce` while removing movement, and gate hover motion behind `@media (hover: hover) and (pointer: fine)`.
- **Do** keep ASCII art within the glyph set in `app/fonts/jetbrains-mono-drawings.woff2` unless re-subsetting the font.

### Don't
- **Don't** pair `1px` borders with wide soft shadows on cards.
- **Don't** add a second accent color or drop drawing contrast below 4.5:1 on `--well`.
- **Don't** tighten display tracking past `-0.04em`.

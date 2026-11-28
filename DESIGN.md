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

<!-- impeccable:design-map -->
Name: Toby Godat
Colors: ground-light #fafaf9, card-light #ffffff, well-light #f4f4f5, chip-light #f1f1f2, border-light #e4e4e7, outline-light #d4d4d8, ink-light #111113, body-light #3f3f46, nav-light #52525b, muted-light #6b6b73, quiet-light #71717a (+21 more in the frontmatter)
Fonts: Inter (display, headline, section, column, dialog, body, summary, small, caption, hint); JetBrains Mono (mono)
Spacing: page 640px, projects 820px, gutter 24px, gutter-mobile 16px, section-gap 64px, section-gap-mobile 52px, hero-gap 28px
Radius: focus 4px, media 8px, card 14px, pill 999px
Rules:
- The Single-Accent Rule. Teal marks only interactive feedback (link and button hovers, focus rings), active "present" role dots, and one focal element inside each ASCII drawing (the bird, Fiada's path, Inkling's kept edit, Keystone's recovery lines, Stilltype's weak pairs and...
- The Border-Only Rule. Cards, wells, pills, and dialogs separate levels through tonal surfaces (`--ground`, `--well`, `--card`, `--chip`) and `1px` borders (`--border`, shifting to `--outline` or `--accent` on hover) instead of drop shadows.
Don't:
- Don't pair `1px` borders with wide soft shadows on cards.
- Don't add a second accent color or drop drawing contrast below 4.5:1 on `--well`.
- Don't tighten display tracking past `-0.04em`.
Do:
- Do keep all site copy in `content/site.ts` and register every project drawing in `components/thumbnails.tsx`.
- Do keep opacity transitions under `prefers-reduced-motion: reduce` while removing movement, and gate hover motion behind `@media (hover: hover) and (pointer: fine)`.
- Do keep ASCII art within the glyph set in `app/fonts/jetbrains-mono-drawings.woff2` unless re-subsetting the font.
Map: app/globals.css
Map: app/layout.tsx
Map: app/fonts/jetbrains-mono-drawings.woff2
Map: app/fonts/OFL.txt
Map: app/opengraph-image.png
Map: docs/og-image.html
Map: app/opengraph-image.alt.txt
Map: components/ThemeToggle.tsx
Full: .impeccable/design-full.md (read a section when you need its detail)

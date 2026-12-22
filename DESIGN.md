# Design rules

Tokens and sizes live in `app/globals.css`. This file holds the rules the code can't explain.

- **One accent.** Teal marks only interactive feedback, active "present" dots and one focal element inside each ASCII drawing. Don't add a second accent color.
- **Borders, not shadows.** Cards, wells, pills and dialogs separate through tonal surfaces and `1px` borders. Don't pair a border with a wide soft shadow.
- **Contrast.** Drawing text stays at 4.5:1 or higher on `--well` in both themes. Quiet background glyphs use weight `300` instead of lower contrast.
- **Type.** Don't tighten display tracking past `-0.04em`.
- **Motion.** Under `prefers-reduced-motion: reduce`, remove movement but keep opacity transitions. Gate hover motion behind `@media (hover: hover) and (pointer: fine)`.
- **Fold.** The sky scene shrinks on phones and hides on short viewports so "Things I've built" stays reachable above the fold.

## Drawing font

The sky scene and project drawings use a subset of JetBrains Mono 2.304 (`app/fonts/jetbrains-mono-drawings.woff2`). It covers `U+0020-007E` plus `·→↩∘─│┌┐└┘├┤○●✓✗`.

If a drawing needs another glyph, re-subset the upstream variable font. First run `fonttools varLib.instancer` with `wght=300:500`, then:

```sh
pyftsubset <instanced font> --unicodes=U+0020-007E --text="..." --layout-features='' --no-hinting --desubroutinize --flavor=woff2 --output-file=app/fonts/jetbrains-mono-drawings.woff2
```

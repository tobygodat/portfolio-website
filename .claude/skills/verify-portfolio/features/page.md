# Page

The page shows Toby's name and links first, then the projects, then Work and School, in one column that never scrolls sideways.

## Sub-features

- `hero`: the name "Toby Godat", the headline, "Reach out" (mailto) and "See projects" (`#projects`).
- `history`: Work and School columns, each with at least one entry.
- `no-sideways`: the page is never wider than the viewport.

## How to get to it (user POV)

- Open `/`. The header links `projects`, `work` and `school` jump to `#projects`, `#work` and `#school`.

## Driving it with check.sh

Preconditions: the doctor passed.

- **Hero.** Checks `<theme> <width> hero`: the `h1`, the `.headline` text and the two links in `.hero`.
- **Work and School.** Checks `<theme> <width> work and school`: `#work h2` and `#school h2` each read their name and contain an `.entry`.
- **Width.** Checks `<theme> <width> no sideways scroll`: `scrollWidth` is at most `innerWidth`.
- **Proof.** `<theme>-<width>-page.png` is a full-page capture.

## Gotchas

- The sky scene is hidden below 640px wide or 560px tall, so the 390 capture has no scene.
- With reduced motion the scene is a still picture. That is expected, not a broken animation.

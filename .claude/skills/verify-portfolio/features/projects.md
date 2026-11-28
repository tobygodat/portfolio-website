# Projects

"Things I've built" shows the projects in two groups. Each tile opens a dialog that goes into depth.

## Sub-features

- `groups`: "Personal projects" (Fiada, Inkling, Keystone, Stilltype), then "Built for teams" (SLSG ID, vidaRPM).
- `dialog-open`: a click on a tile opens a dialog titled with the project's name.
- `dialog-shot`: Fiada, Inkling, Keystone and Stilltype show a screenshot in the theme in use (`/projects/<id>-<theme>.avif`).
- `dialog-close`: the Close button is visible and on top, Esc closes the dialog, and focus returns to the tile.
- `dialog-fit`: the dialog fits the viewport and does not scroll sideways.

## How to get to it (user POV)

- "See projects" in the hero or `projects` in the header, then a click anywhere on a tile.

## Driving it with check.sh

Preconditions: the doctor passed.

- **Groups.** Checks `<theme> <width> project groups`: the group titles and tile names in order match `EXPECT`.
- **Open.** Clicks the centre of the tile's drawing with `mouse move`, `mouse down` and `mouse up`. Checks `<name> dialog opens`: `dialog` is open and `#sheet-title` is the name.
- **Screenshot.** For names in `SHOTS`, checks `<name> screenshot loads`: the `img` loaded and its URL ends in `-<theme>.avif`.
- **Close button and fit.** Checks `<name> close button visible` (`button[aria-label=Close]` is at least 24px and `elementFromPoint` hits it) and `<name> dialog fits`.
- **Esc.** Presses Escape. Checks `<name> Esc closes, focus returns`: the dialog is closed and the focused element is that tile's button.
- **Proof.** `<theme>-<width>-<name>.png` captures each open dialog. After all dialogs, `no page errors` requires an empty `agent-browser errors`.

## Gotchas

- `agent-browser click` refuses a tile's button with "covered by <::after>". The button's own `::after` covers the tile so the whole tile opens the dialog. Click with the mouse, as `check.sh` does.
- At 390px the tile links are hidden. They appear in the dialog instead.
- SLSG ID and vidaRPM have no screenshot. Their dialogs show the drawing.
- The dialog picks its screenshot when it opens, so a theme switch while it is open does not swap the image.

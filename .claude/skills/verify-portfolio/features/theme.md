# Theme

The page has a light theme and a dark theme. It follows the system until the visitor picks one with the footer pill, and then it saves that choice.

## Sub-features

- `system`: with nothing saved, `<html data-theme>` follows `prefers-color-scheme`.
- `pill`: the footer button "Switch to <other> theme" swaps the theme at once and saves it in `localStorage.theme`.

## How to get to it (user POV)

- Set the system appearance, or click the word `light` or `dark` in the footer.

## Driving it with check.sh

Preconditions: the doctor passed.

- **System.** Runs `agent-browser set media <theme> reduced-motion`, then opens `/`. Checks `<theme> <width> theme`: `data-theme` is `<theme>`.
- **Pill.** In light, runs `find role button click --name 'Switch to dark theme'`, then reloads. Checks `theme pill switches and saves`: `data-theme` and `localStorage.theme` are both `dark`.

## Gotchas

- A saved theme overrides `set media` for the rest of the browser session. That is why `check.sh` checks the pill last.

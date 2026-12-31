## What

A bar that floats at the bottom of the window while rows are chosen: how many, what can be done with them, and a way out.

## Capabilities

- `count`, `onClear`, and `onSelectAll` with `total` for the rows on other pages.
- The actions are the kit's own `Button`s, in the colours of the inverse ground.
- A screen reader hears the number each time it changes. It moves in from below; with reduced motion it is there at once.
- Reads `--sf-inverse` and `--sf-on-inverse`; without them the text and page colours, turned over.
- Optional tokens for glass: `--sf-selection-bar-bg` (falls back to the inverse ground), `--sf-selection-bar-backdrop` (none),
  `--sf-selection-bar-border` (none), `--sf-selection-bar-shadow` (`--sf-shadow-3`), `--sf-selection-bar-radius` (32 px).
- `--sf-selection-bar-key-bg`: the ground of the outlined buttons in it (falls back to `--sf-surface`).

## Use it when / do not use it when

- `PanelTable` with `selectable` draws it by itself. Use it alone for a board or a grid of cards.
- Do not use it for the actions of a single record: those belong in its row.

## Limitations

- It lies over the end of the page: leave about 100 px free there, and hide other bars at the bottom while it is shown
  (`body:has([data-slot=selection-bar])`).

## Changelog

- 1.0.0 (2026-12-30)

## What

A row of soft pills with solid icons, of which one is chosen: a filter above a list or cards.

## Capabilities

- One value is always chosen. One stop for Tab; arrow keys, Home and End go from chip to chip, Enter or Space chooses.
- `mark` puts a small dot in a state's colour at the icon; the chosen chip has none.
- Optional tokens: `--sf-filter-chip-bg` (falls back to `--sf-surface-2`), `-hover` (`--sf-surface-3`), `-shadow` (none), and for the
  chosen one `-fill` (`--sf-fill`, may be a gradient), `-on-fill` (`--sf-on-fill`), `-fill-shadow` (none); `--sf-radius-chip`.

## Use it when / do not use it when

- Use it for three to seven filters of what stands below.
- Do not use it to change the page (`Tabs`) or for several values at once (`ToggleGroup` with `multiple`).

## Limitations

- Icons are filled: choose ones that can still be told apart as a solid shape.
- The words on a gradient are not covered by the theme check.

## Changelog

- 1.0.0 (2026-12-29)

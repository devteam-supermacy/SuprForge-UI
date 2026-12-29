## What

The glass pill that `SearchField` and `IconField` share: an icon on a round light, then a bare input.

## Capabilities

- `icon`, `children`. Pressing it anywhere starts the typing; focus and an invalid input show on its edge.
- Optional tokens: `--sf-search-bg` (falls back to `--sf-field-fill`), `-hover` (the ground), `-shadow` (`--sf-field-shadow`),
  `-backdrop` (none), `-rim` (`--sf-control-border`, may be a gradient), `-rim-width` (1px), `-orb` (`--sf-surface-2`), `-orb-shadow` (none).

## Use it when / do not use it when

- Use it to build another kind of field. To search use `SearchField`, in a form `IconField`.

## Limitations

- It gives the input no name: set `aria-label` or `aria-labelledby` on it.

## Changelog

- 1.0.0 (2026-12-29)

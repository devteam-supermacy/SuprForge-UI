## What

A glass pill with words, its icon on a round light in front of them. Glass, rim and shadow come from the skin.

## Capabilities

- Built on `Button`: `onClick`, `disabled`, `type`, and `render` for a link. `size`: `md` or `lg`, as high as the kit's buttons.
- Optional tokens: `--sf-glass-button-bg` (falls back to `--sf-outline-bg`), `-hover` (`--sf-surface-2`), `-shadow`
  (`--sf-outline-shadow`), `-backdrop` (none), `-radius` (`--sf-radius-pill`), `-rim` (`--sf-border`, may be a gradient),
  `-rim-width` (1px), `-orb` (`--sf-surface-2`), `-orb-shadow` (none). A skin that sets none gets a flat outlined pill.

## Use it when / do not use it when

- Use it for the one action of a page that makes something new, such as "New task".
- Do not use it for a dialog's buttons or an icon alone: `Button` and `IconButton`.

## Limitations

- It always has an icon, and no loading state.

## Changelog

- 1.0.0 (2026-12-29)

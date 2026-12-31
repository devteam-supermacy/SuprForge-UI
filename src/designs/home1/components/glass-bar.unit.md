## What

A pane of glass around one row of tabs or segments: fill, blur, shadow, edge and corner come from the skin.

## Capabilities

- Holds `Tabs` or `ToggleGroup` with `variant="pill"` and takes the place of their own bar.
- `end`: one small round button after the row, inside the same pane.
- Optional tokens: `--sf-glass-bar-bg` (falls back to `--sf-surface-2`), `--sf-glass-bar-radius` (`--sf-radius-pill`),
  `--sf-glass-bar-border`, `--sf-glass-bar-shadow`, `--sf-glass-bar-backdrop` (none), `--sf-glass-bar-pill-shadow` (`--sf-shadow-1`),
  and for the words `--sf-glass-bar-font`, `--sf-glass-bar-weight` (500), `--sf-glass-bar-text` (`--sf-text-sm`). A skin that sets none gets the flat bar.

## Use it when / do not use it when

- Use it when a row of tabs should be glass.
- Do not use it for a card or a menu: `Card material="frosted"` and the pop-ups have their own glass.

## Limitations

- The blur shows only when something lies behind the bar; on a plain ground only fill, edge and shadow are seen.
- It adds no role and no name: the control inside brings both.

## Changelog

- 1.1.0 (2026-12-29): `end`.
- 1.0.0 (2026-12-28)

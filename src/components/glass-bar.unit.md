## What

A pane of glass around one row of tabs or segments: fill, blur, shadow, edge and corner come from the skin.

## Capabilities

- Holds `Tabs` or `ToggleGroup` with `variant="pill"` and takes the place of their own bar.
- Also holds a row or column of `IconButton`s with `variant="segment"` and `shape="pill"`; the chosen one has
  `aria-current="page"`.
- `variant`: `quiet` (default) on a card, `raised` on the page itself. `raised` reads `--sf-glass-bar-raised-bg` and
  `--sf-glass-bar-raised-shadow` (both fall back to the quiet ones) and `--sf-glass-bar-raised-tab-h` (32 px).
- The fill of the chosen tab is one key that slides to the next one, in `--sf-duration-slow` and `--sf-ease`. With reduced
  motion it changes at once.
- Optional tokens: `--sf-glass-bar-bg` (falls back to `--sf-surface-2`), `--sf-glass-bar-radius` and
  `--sf-glass-bar-tab-radius` for the tabs inside (both a pill),
  `--sf-glass-bar-border`, `--sf-glass-bar-shadow`, `--sf-glass-bar-backdrop` (none). A skin that sets none gets the flat bar.

## Use it when / do not use it when

- Use it when a row of tabs should be glass.
- Do not use it for a card or a menu: `Card material="frosted"` and the pop-ups have their own glass.

## Limitations

- The blur shows only when something lies behind the bar; on a plain ground only fill, edge and shadow are seen.
- It adds no role and no name: the control inside brings both.

## Changelog

- 1.0.0 (2026-12-28)

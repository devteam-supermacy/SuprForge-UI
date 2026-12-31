## What

A cover around the kit's `Checkbox` that a skin can draw as a key: larger, with its own corner and shadow, and a faint tick while it is off.

## Capabilities

- Behaviour, keyboard and names are the kit's. The whole key and the `label` can be pressed.
- Ticked and part-ticked take the fill of the main button (`--sf-fill`, `--sf-on-fill`).
- Optional tokens: `--sf-check-key-size` (16 px), `-radius` (4 px), `-bg` (`--sf-surface`), `-line` (`--sf-control-border`), `-shadow` (none),
  `-line-on` (`--sf-accent`), `-shadow-on` (none), `-rest` (how strong the faint tick is, 0).

## Use it when / do not use it when

- Around every `Checkbox` on a page; `PanelTable` does it by itself.
- Not around a `Checkbox` that has its own `label`: give the label here.

## Limitations

- When the kit's `Checkbox` gets these tokens itself, this part can go.

## Changelog

- 1.0.0 (2026-12-30)

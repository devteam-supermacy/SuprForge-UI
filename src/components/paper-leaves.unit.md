## What

A picture of cut paper: sheets with a wavy cut, one below the other, and leaves in the depth. Drawn as SVG in the colours of the skin.

## Capabilities

- It fills its box. The paper lies at the start and runs into `bg-surface` without a seam; the leaves lie at the end.
- Decorative: a screen reader skips it. No picture file, no motion, light and dark.
- Optional tokens: `--sf-paper-deep` (the depth), `--sf-paper-leaf` (a leaf in full light), `--sf-paper-low` and `--sf-paper-mid` (the sheets
  below the top one), `--sf-paper-shadow`.

## Use it when / do not use it when

- Use it once on a page before sign-in, on `bg-surface`, beside or behind a form.
- Do not use it inside the dashboard, or behind words that have no ground of their own.

## Limitations

- In a tall box the right part is cut off, in a wide one the top and bottom.
- One drawing; the leaves cannot be chosen.
- Shadows are SVG filters: do not animate it or show many.

## Changelog

- 1.0.0 (2026-12-31)

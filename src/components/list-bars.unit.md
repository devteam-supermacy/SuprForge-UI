## What

A few figures as rows or as bars. When the view changes, each row draws in to a circle around its icon, moves over and grows into its bar.

## Capabilities

- `view`: `list` (name, figure, share of the total; the largest first) or `bars` (in the order of `items`; the highest stands out).
- The page owns `view` and the control that changes it. A change half way turns round from where it is.
- Both views have the same `height`, so nothing around them moves.
- The names and figures are text in both views. With reduced motion the view changes at once. The pace follows `--sf-duration-slow`.
- Optional tokens: `--sf-list-bars-row`, `--sf-list-bars-bar`, `--sf-list-bars-lead`, `--sf-list-bars-on-lead`.

## Use it when / do not use it when

- Use it for two to six named parts of one total, on a card.
- Do not use it for a course over time (`BarLineChart`), for many entries (`DataTable`) or for negative figures.

## Limitations

- A bar is never lower than its icon (28 px), so very small figures look a little larger than they are; the figure over it is exact.
- New figures are not animated, and rows are not links.

## Changelog

- 1.0.0 (2026-12-30)

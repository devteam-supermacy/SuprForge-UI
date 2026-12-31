## What

Many thin bars with one line over them on the same scale, a stretch of bars that stands out, and a note on it.

## Capabilities

- Everything `chart-plot` can do: axis, names, read-out by pointer and keyboard, a note.
- `highlight` darkens a stretch and draws a rail under it.
- `axis={false}` with no `ticks` gives a bare picture for a small card.
- Colours are chart tones, so they follow the skin in light and dark.

## Use it when / do not use it when

- Use it for a long run of values (some 30 to 180) next to their trend.
- For a few bars, or bars side by side, use `ui-component:charts` (`BarChart`).

## Limitations

- One bar series and one line. No legend and no data table.
- The stretch is shown, not dragged.

## Changelog

- 1.0.0 (2026-12-28)

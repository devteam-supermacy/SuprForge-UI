## What

The frame of a small chart: value axis, names under the plot, read-out by pointer and keyboard, and a note over the plot.

## Capabilities

- `marks` draws the chart as SVG; `overlay` draws dots and handles that must keep their shape.
- `scale` gives the axis values; the first and last are the edges of the plot.
- Every value is read out by pointer and by keyboard (arrows, Home, End, Escape).
- `note` lies over a stretch of values, at the foot or above the middle.

## Use it when / do not use it when

- Use it to draw a new kind of small chart. `bar-line-chart` and `range-chart` are made with it.
- For plain bars, lines and areas use `ui-component:charts`.

## Limitations

- The scale is not worked out from the data: the caller gives it.
- No legend and no data table: write the legend beside the chart, and say in `label` what it shows.
- A note is 168 to 216 px wide and hides the marks under it; the keyboard still reads them.

## Changelog

- 1.0.0 (2026-12-28)

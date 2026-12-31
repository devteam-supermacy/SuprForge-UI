## What

The room between a lower and an upper value over many steps, as a hatched band or as stems.

## Capabilities

- `variant="band"`: two dotted lines with a hatched band between them. `variant="stems"`: a strong piece on a pale stem.
- Everything `chart-plot` can do: axis, names, read-out by pointer and keyboard, a note.

## Use it when / do not use it when

- Use it for a forecast next to what happened, over some 20 to 60 steps.
- For two lines that cross, use `ui-component:charts` (`AreaChart`): a band says that one is always above.

## Limitations

- The stems end at different heights for the look only; the foot of a stem carries no value.
- No legend and no data table.

## Changelog

- 1.0.0 (2026-12-28)

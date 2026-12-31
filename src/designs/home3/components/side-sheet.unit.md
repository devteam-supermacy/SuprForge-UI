## What

The kit's `Sheet` from the right, with the two corners towards the page rounded.

## Capabilities

- Everything `Sheet` takes, except `side` and `panelClassName`.
- Optional token: `--sf-sheet-radius` (falls back to `--sf-radius-overlay`). Below 640 px the corners are square, because the panel fills the screen.

## Use it when / do not use it when

- For a form or a detail beside its list. For a panel from another side use the kit's `Sheet`.

## Limitations

- When the kit's `Sheet` gets this token itself, this part can go.

## What

A card with a cut in its upper right corner. Round buttons lie in the cut, on the ground of the page.

## Capabilities

- `header` stands beside the cut, `actions` in it, the rest is `children`. Without `actions` it is a plain rounded card.
- `tone`: `surface`, `raised` (a step nearer), `accent` (the one card that comes next) and `inverse` (against the page). Kit parts inside write in
  the colour of that ground.
- `as` and `label` make it a named `section`, an `article` or a list item.
- Optional tokens: `--sf-notch-raised` (falls back to `--sf-surface`), `--sf-notch-accent` (falls back to `--sf-accent-soft`), `--sf-notch-on-accent` (`--sf-accent-text`),
  `--sf-inverse`, `--sf-on-inverse`. For a select or outlined button on a `raised` or `accent` card: `--sf-notch-raised-key-bg`, `-shadow`, `--sf-notch-accent-key-bg`, `-shadow` (fall back to nothing). For the buttons in the cut, `variant="outline"`: `--sf-notch-action-bg`, `-hover`, `-line`, `-shadow` (fall back
  to the look of every outlined button). The large corners are `--sf-radius-card`.

## Use it when / do not use it when

- Use it for a card with one or two actions that belong to the whole card.
- Do not use it for plain content, or with more than three buttons: that is `Card`.

## Limitations

- The head is 50 px high, made for buttons of `size="lg"`. A taller head reaches down into the body.
- The fill has to be one solid colour: head, corner and body are three pieces. It has no border and no shadow.
- The cut is always on the right, also in a right-to-left page.

## Changelog

- 1.0.0 (2026-12-29)

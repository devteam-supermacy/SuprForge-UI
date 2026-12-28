## What

A card that is a frosted pane (`plain`) or a glowing gradient ground (`rose`, `sky`, `amber`, `meadow`, `mist`).

## Capabilities

- On a glowing ground the kit's buttons, fields, avatars and progress inside turn into glass and write in one colour.
- Optional tokens: `--sf-aurora-rose`, `-sky`, `-amber`, `-meadow`, `-mist` (fall back to `--sf-fill`), `--sf-on-aurora` (`--sf-on-fill`), `--sf-inverse` for read-outs over a chart (`--sf-fill`), `--sf-aurora-rose-edge` and the same for each tone (edge and glass fills; falls back to the text colour), `--sf-glow-blur`, `-shadow`, `-radius`, and for `plain` `--sf-glass-bg`, `-border`, `-shadow`, `-backdrop`.

## Use it when / do not use it when

- Use a glowing tone for the one or two cards of a row that need attention.
- Do not use it for every card, nor for a notice: `Alert` says what is wrong.

## Limitations

- The colour alone says nothing: write the state in words too.
- The checks do not know the gradients. A skin that sets them has to look that its words can be read.

## Changelog

- 1.0.0 (2026-12-28)

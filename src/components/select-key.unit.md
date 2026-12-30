## What

A cover for the kit's `Select` that lets a skin draw it as a key, as its buttons are, and leaves text fields as they are.

## Capabilities

- Holds one `Select` or a whole row of filters. Behaviour, keyboard and the list are the kit's.
- Its words keep their own colour on a coloured card.
- Optional tokens: `--sf-select-key-bg` (falls back to `--sf-field-fill`), `--sf-select-key-fg` (`--sf-fg`), `--sf-select-key-line`
  (`--sf-control-border`), `--sf-select-key-shadow` (`--sf-field-shadow`).

## Use it when / do not use it when

- For a choice that acts at once: a filter, the stage of a ticket.
- Not in a form between text fields: there a `Select` looks like the other fields.

## Limitations

- The open list lies outside it and has the look of every menu (`--sf-overlay`, `--sf-radius-menu`, `--sf-shadow-menu`).
- An `Input` inside takes the same look.

## Changelog

- 1.0.0 (2026-12-30)

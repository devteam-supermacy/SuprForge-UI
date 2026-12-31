## What

A pill to search in: a field without a line, a soft shadow, and a round filled button at its end.

## Capabilities

- `value` and `onValueChange`; `onSubmit` for Enter and the button. Without `onSubmit` the button puts the cursor into the field.
- While there is text, a small button clears it.
- Optional tokens: `--sf-search-bg` (falls back to `--sf-field-fill`), `--sf-search-shadow` (`--sf-shadow-2`). The button is the
  kit's main button and follows `--sf-fill`.

## Use it when / do not use it when

- Use it over a list or a table. `PanelTable` draws it by itself.
- Do not use it in a form of fields: `Input` is for that. For suggestions while one writes, use the kit's `SearchAutocomplete`.

## Limitations

- It has no width of its own: give it one with `className`.

## Changelog

- 1.0.0 (2026-12-30)

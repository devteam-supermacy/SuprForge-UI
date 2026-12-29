## What

A glass pill to search in: a magnifying glass on a round light, then the words.

## Capabilities

- `label`, `value`, `onValueChange`, `placeholder`, `disabled`. Built on the kit's `Input`, `variant="bare"`, `type="search"`.
- As high as the kit's large buttons and as wide as its place: set the width with `className`.
- Optional tokens: `--sf-search-bg` (falls back to `--sf-field-fill`), `-hover` (the ground), `-shadow` (`--sf-field-shadow`),
  `-backdrop` (none), `-rim` (`--sf-control-border`, may be a gradient), `-rim-width` (1px), `-orb` (`--sf-surface-2`), `-orb-shadow` (none).

## Use it when / do not use it when

- Use it above a list or cards that get shorter while one types. `KeyedDataTable` has it built in.
- Do not use it in a form (`Input`), or to choose one of many values (`Combobox`).

## Limitations

- No list of suggestions, and no error state.

## Changelog

- 1.0.0 (2026-12-29)

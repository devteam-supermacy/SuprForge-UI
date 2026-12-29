## What

A bar that shows a person's picture in front of a chosen value and opens the list of values.

## Capabilities

- Built on `DropdownMenu`, `Button` and `Avatar`: arrow keys, typing a letter, Escape. The whole bar can be pressed.
- `src` for a picture; without it the initials of `person`.
- Fill, edge and light come from the field's own tokens: `--sf-field-fill`, `--sf-control-border`, `--sf-field-shadow`.

## Use it when / do not use it when

- Use it for a state that belongs to somebody, such as the status of a task.
- Do not use it in a form: it sends no value and has no error state. `Select` does.

## Limitations

- To a screen reader it is a menu, not a list box: the chosen value is in the name of the button and has a tick in the list.
- The list is not as wide as the bar.

## Changelog

- 1.0.0 (2026-12-29)

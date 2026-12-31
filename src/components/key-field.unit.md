## What

A raised pill to type in, with a sign at its start and its name inside, for a short form such as signing in.

## Capabilities

- `type`: `text`, `email` or `password`; a password has a button that shows or hides it.
- `error` marks the field, stands under it and is read out.
- Optional tokens: `--sf-key-field-bg` (falls back to `--sf-search-bg`, then the fill of a field), `--sf-key-field-shadow` (`--sf-search-shadow`),
  `--sf-key-field-h` (52 px).

## Use it when / do not use it when

- For one or two well-known fields: email, password.
- In a longer form use the kit's fields: their name stays in sight while one types.

## Limitations

- The name is only seen while the field is empty; a screen reader always has it.
- Always required, and without a hint.

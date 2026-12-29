## What

A field of a form in a pill of glass: an icon on a round light, then the words. With label, hint and error.

## Capabilities

- `label`, `icon`, `value`, `onValueChange`, `onBlur`, `hint`, `error`, `required`, `disabled`, `type`, `maxLength`.
- Built on the kit's `FormField` and `Input`, `variant="bare"`: the error is read out and tied to the field, and its rim turns red.
- Look and tokens: `icon-pill.unit.md`.

## Use it when / do not use it when

- Use it in a short form where each field has a clear picture. In a long form use the fields of `useSuprForm`.

## Limitations

- One line of text only. It is not bound to a form: give it the value and the error.

## Changelog

- 1.0.0 (2026-12-29)

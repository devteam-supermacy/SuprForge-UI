## What

A message in the corner that asks yes or no: the question in a filled pill, a round cross and a round tick beside it.

## Capabilities

- `QuestionToastProvider` once per app; below it `const ask = useQuestionToast()` and `await ask({ title })`: true for the tick,
  false for the cross or Escape. `icon`, `confirmLabel` and `cancelLabel` are optional; the labels are read out and shown as tips.
- It stays until it is answered and does not block the page. Focus starts on the cross and goes back afterwards.
- Messages of the kit's `Toaster` stand above it while it is open (`--sf-toast-bottom`).
- A second question, or leaving the page that asked, answers the open one with no.
- Optional tokens: `--sf-question-bg` (falls back to `--sf-fill`), `-fg` (`--sf-on-fill`), `-shadow` (none), `-tray`
  (`--sf-overlay`), `-tray-shadow` (`--sf-shadow-dialog`), `-tray-backdrop` (none), `-no-bg` (`--sf-surface-2`), `-no-hover`
  (`--sf-surface-3`), `-no-shadow` (none). The tick is the skin's main button: `--sf-fill`, `--sf-on-fill`.

## Use it when / do not use it when

- Use it for a short question about something that can be put right again, such as "Put Storefront live for everyone?".
- Do not use it to delete, or when the answer needs an explanation: `useConfirm`, which stops the page until it is answered.
- Do not use it to tell something: `toast`.

## Limitations

- One question at a time, one short text and no second line.

## Changelog

- 1.0.0 (2026-12-29)

## What

A message at the bottom of the window, in the middle, that asks yes or no: the question in a filled pill, a round cross and a round tick beside it.

## Capabilities

- `QuestionToastProvider` once per app; below it `const ask = useQuestionToast()` and `await ask({ title })`: true for the tick,
  false for the cross or Escape. `icon`, `confirmLabel` and `cancelLabel` are optional; the labels are read out and shown as tips.
- It stays until it is answered and does not block the page. Focus starts on the cross and goes back afterwards.
- Messages (`toast` of `message-toast.tsx`, and the kit's) stand above it while it is open (`--sf-toast-bottom`).
- It comes as its icon alone and then opens to the full question; when it is answered it folds up the same way. The answer
  counts at once. With reduced motion it comes and goes without moving.
- A second question, or leaving the page that asked, answers the open one with no.
- Look, movement and tokens: `pill-toast.unit.md`.

## Use it when / do not use it when

- Use it for a short question about something that can be put right again, such as "Put Storefront live for everyone?".
- Use it to delete only when the message afterwards offers "Undo".
- Do not use it when something is gone for good, or when the answer needs an explanation: `useConfirm`, which stops the page until it is answered.
- Do not use it to tell something: `toast`.

## Limitations

- One question at a time, one short text and no second line.

## Changelog

- 1.0.0 (2026-12-29)

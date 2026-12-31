## What

Short messages at the bottom of the window, in the middle, in the look and movement of `QuestionToast`.

## Capabilities

- `MessageToaster` once, in the root layout; then `toast(title, options?)`, `toast.success`, `.error`, `.info` and
  `.dismiss(id?)` from anywhere. Names and options are those of the kit's `toast`, so only the import differs; `icon` is new.
- Closes after 5 seconds (`duration`), counted again when the pointer moves over it; it waits while the keyboard is on it. `action` adds a button such as "Undo".
- Three at once, the newest at the bottom; the oldest makes room. They stand above an open question.
- Read out politely; an error, or `priority: "high"`, at once.
- Look and tokens: `pill-toast.unit.md`.

## Use it when / do not use it when

- Use it to say that something was done. To ask, `useQuestionToast`; for what must stay in sight, `Alert`.

## Limitations

- The ground is the same for every tone: the icon and the words say what it is.
- Messages that parts of the kit raise themselves (`CsvExportButton`, `useSuprForm`) still come from the kit's `Toaster`.

## Changelog

- 1.0.0 (2026-12-29)

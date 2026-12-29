## What

The shape and the movement that `QuestionToast` and `MessageToaster` share: a filled pill of words with round buttons on a tray of glass.

## Capabilities

- `PillToast`: `icon`, words, `buttons`, `closing`, `onClosed`. It comes as its icon alone, then opens to its full width; with
  `closing` it folds up the same way and calls `onClosed`. With reduced motion it comes and goes without moving.
- `PillToastButton`: `quiet` or `strong`; round with an icon and a `label`, longer with a word.
- In a pile, inside an element with `data-part="slot"`, the others move aside for it.
- Optional tokens: `--sf-question-bg` (falls back to `--sf-fill`), `-fg` (`--sf-on-fill`), `-shadow` (none), `-tray`
  (`--sf-overlay`), `-tray-shadow` (`--sf-shadow-dialog`), `-tray-backdrop` (none), `-no-bg` (`--sf-surface-2`), `-no-hover`
  (`--sf-surface-3`), `-no-shadow` (none). The strong button is the skin's main button: `--sf-fill`, `--sf-on-fill`.

## Use it when / do not use it when

- Use it to build another kind of short message. To say something use `toast`, to ask use `useQuestionToast`.

## Limitations

- It has no place on the screen of its own: the part around it sets that.

## Changelog

- 1.0.0 (2026-12-29)

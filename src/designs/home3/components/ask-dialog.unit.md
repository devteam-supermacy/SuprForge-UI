## What

A question with two answers in the look of the skin's buttons: `AskDialog`, and `AskProvider` with `useAsk` to wait for the answer.

## Capabilities

- `await ask({ title, description, confirmLabel, tone })` is true for yes. Same names as the kit's `useConfirm`.
- Cancel is an outlined button, so it has the shadow a skin gives those; the kit's own has a `secondary` one, which has no such token.
- The keyboard starts on Cancel. Escape, the cross and a press outside mean no.
- `DialogHead` is its title with the sign: give it to the `title` of any `Dialog`, and all dialogs begin alike.
- Built on the kit's `Dialog`: reads `--sf-dialog-bg`, `--sf-radius-dialog`, `--sf-shadow-dialog`. Optional tokens of its own:
  `--sf-ask-icon-radius` (round) and `--sf-ask-icon-shadow` (none).

## Use it when / do not use it when

- Before something that cannot be undone, or that everyone will see.
- Not for a form: that is `Dialog`.

## Limitations

- A screen reader hears a dialog, not an alert dialog as with the kit's `AlertDialog`.
- When the kit's `AlertDialog` has a token for the shadow of Cancel, go back to `useConfirm`: only the name of the hook changes.

## Changelog

- 1.0.0 (2026-12-30)

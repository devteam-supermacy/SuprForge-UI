## What

A question with two answers on a pane of clear glass, over the part of the page it is about.

## Capabilities

- `title`, `children` (one sentence), `confirmLabel`, `cancelLabel`, `onConfirm`, `onCancel`, `icon`, `tone`: danger or accent.
- Focus starts on the safe answer.
- Optional tokens: `--sf-glass-question-bg` (falls back to `--sf-overlay`), `-border` (`--sf-border`), `-radius` (`--sf-radius-dialog`),
  `-shadow` (`--sf-shadow-dialog`), `-backdrop` (none), `-veil` (none, over what lies behind). It also reads `--sf-disc-bg`, `--sf-disc-shadow`.

## Use it when / do not use it when

- Use it inside a drawer or a card, when leaving would lose what was typed.
- Do not use it over the whole page: `useConfirm`, or `useQuestionToast` for a short yes or no.

## Limitations

- It covers its nearest positioned parent. That parent sets `inert` on what lies behind, answers Escape, and gives the focus back.

## Changelog

- 1.0.0 (2026-12-29)

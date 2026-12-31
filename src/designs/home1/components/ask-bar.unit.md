## What

A dark glass tray with a one-line prompt, a round send button and questions to choose from.

## Capabilities

- `suggestions` and `actions` take kit buttons; inside the tray they write in the colours of the inverse ground.
- Dark in light mode and in dark mode.
- Optional tokens: `--sf-ask-tray`, `--sf-ask-chip`, `--sf-ask-backdrop`. It also reads `--sf-inverse` and `--sf-on-inverse`.

## Use it when / do not use it when

- Use it for one question over a page, placed by the caller (for example `sticky bottom-5`).
- For attachments, several lines, Stop or a mode switch use `ui-component:ai` (`PromptComposer`).

## Limitations

- Text only. An empty question is not sent.
- It does not place itself and does not keep the content above it clear.

## Changelog

- 1.0.0 (2026-12-28)

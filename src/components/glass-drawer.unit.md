## What

A modal panel that slides in from the right, with round corners on the side of the page.

## Capabilities

- `open`, `onRequestClose` (Escape, or a press beside it), `label`, `initialFocus`, `width`.
- The page behind cannot be used or scrolled meanwhile. The focus goes in, stays in with Tab, and goes back to where it was.
- It slides out again before it goes; with reduced motion it comes and goes at once. On a phone it fills the screen, without corners.
- Optional tokens: `--sf-glass-drawer-radius` (falls back to `--sf-radius-overlay`), `-shadow` (`--sf-shadow-overlay`), `-veil` (`--wa-scrim`).

## Use it when / do not use it when

- Use it for a form or details over a page, where the design has a rounded drawer.
- Do not use it when the kit's `Sheet` will do; go back to `Sheet` when it has a token for its corners.

## Limitations

- From the right only. The content brings its own title and its own button to close.
- It must be closed when the page is first drawn on the server.

## Changelog

- 1.0.0 (2026-12-29)

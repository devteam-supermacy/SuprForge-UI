## What

A tall menu bar at the side of the window. The open page is a notch in the bar, in the colour of the ground, and slides to the next one.

## Capabilities

- Narrow: a mark on top and icons only, a round filled mark in the notch. Wide: a picture, a name and a line on top, and the names of the pages.
- Wide or narrow follows `data-side-nav="open"` on `<html>`. Set it before the first paint and the bar never jumps.
- `items`, `value` for the open page, `render` for a router's link; `extra` and `actions` at the bottom.
- The notch is a real cut: a gradient or a picture behind the bar shows through.
- It scrolls by itself in a low window. With reduced motion nothing slides.
- Optional tokens: `--sf-side-nav-bg` (falls back to `--sf-inverse`), `-head` (none), `-fg` (`--sf-on-inverse`), `-icon` (the colour of
  the words), `-radius` (28 px), `-w` (72 px), `-w-open` (248 px).

## Use it when / do not use it when

- For up to about ten main pages, on a wide window.
- Do not use it on a phone: show a row or a drawer there.

## Limitations

- The caller places it (`fixed inset-y-3 start-3`) and leaves room beside it.
- One level only: pages below a page belong in tabs on the page.
- The notch opens to the right; it is not turned over for right-to-left languages.

## Changelog

- 1.0.0 (2026-12-30)

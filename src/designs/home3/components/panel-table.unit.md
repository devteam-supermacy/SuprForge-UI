## What

The kit's `DataTable` on a soft panel. The head is one bar with round ends, a status is a coloured word, and the pages are
numbers in a bar under the panel.

## Capabilities

- `PanelTable` takes the props of `DataTable`, except `virtualized` and `density`: search, column filters, sorting, chosen rows
  with bulk actions, and pages. It is built from the kit's own table core and capabilities; the pager is new, and the bulk
  actions float at the bottom of the window (`SelectionBar`).
- `rowActions` makes the last column: a menu behind three dots, and at most one button before it.
- `tab` puts a choice for the whole table (`GlassBar variant="raised"`) in a notch, cut into the middle of the panel's
  upper edge.
- Optional tokens: `--sf-table-panel-bg` (falls back to `--sf-surface`), `--sf-table-panel-radius` (24 px),
  `--sf-table-panel-shadow` (none), `--sf-table-head-radius` (a pill), `--sf-table-pager-bg`
  (`--sf-surface-2`). The kit's `--sf-table-*` tokens count here too.

## Use it when / do not use it when

- Use it for a list of records that is the main thing on a page.
- Do not use it inside a card: the panel is the card. Do not use it for thousands of rows: `DataTable virtualized` is for those.

## Limitations

- On a narrow screen the table moves sideways inside the panel; the bar of the head goes with it.
- `tab` lies above the search and the column filters, so it meets the panel only with `searchable={false}` and no `filter`.
- The notch needs about 50 px of free panel on both sides, so keep its words short on a phone.
- Give it a `caption`: the frame that moves is then reached by the keyboard.
- The panel has no blur: the frame of the kit's table has no token for it.

## Changelog

- 1.0.0 (2026-12-30)

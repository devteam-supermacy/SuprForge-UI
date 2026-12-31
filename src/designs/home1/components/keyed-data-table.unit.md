## What

The kit's `DataTable` without the React warning "Each child in a list should have a unique key".

## Capabilities

- The same props, look and behaviour as `DataTable`: it is put together from the kit's own capabilities.
- Its search box is `SearchField`, in the place of the kit's; `searchable` shows or hides it as before.

## Use it when / do not use it when

- Use it for a table with a search, column filters, pages or ticked rows, as long as the kit's table logs the warning.
- Do not use it once the kit is corrected: go back to `DataTable` and delete this part (the search box is then the kit's again).

## Limitations

- A capability that the kit adds to `DataTable` later has to be added here too.

## Changelog

- 1.0.0 (2026-12-29)

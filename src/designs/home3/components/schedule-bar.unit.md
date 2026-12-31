## What

The day in one dark bar: a title, the day, a coloured track with what is planned, and a mark at the time now.

## Capabilities

- `items` lie on the track from their start to their end. The one that runs now is filled, and says so to a screen reader.
- `ticks` writes times where nothing is planned. `day` and `action` take kit buttons.
- On a narrow screen the track goes under the title and scrolls sideways.
- Tokens: `--sf-inverse`, `--sf-on-inverse` (fall back to `--sf-fg`, `--sf-bg`), `--sf-cta-bg`, `--sf-cta-fg`.
  The item that runs now and the mark read the optional `--sf-schedule-now-bg` and `--sf-schedule-now-fg`; without them they
  have the two colours of the bar, turned round.

## Use it when / do not use it when

- Use it for a few appointments of one day, at the top of a page or of the frame.
- Do not use it to plan or to move appointments: that is `EventCalendar`.

## Limitations

- Items must not overlap, and an item shorter than about 25 minutes has no room for its title.
- `now` does not move by itself.

## Changelog

- 1.0.0 (2026-12-29)

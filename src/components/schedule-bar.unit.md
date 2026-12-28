## What

A day as one line: the hours, the part that is over, and the meetings on it.

## Capabilities

- Each event is a button (`onEventClick`); `live` marks the one that is running.
- `day` and `actions` take kit buttons.
- Scrolls sideways when there is no room.
- Optional tokens: `--sf-schedule-past` (falls back to `--sf-cta-bg`), `--sf-glass-bg`, `-border`, `-backdrop`.

## Use it when / do not use it when

- Use it in the frame, for one day with a few events.
- For a week, or to move events, use `EventCalendar`.

## Limitations

- Events that lie close together overlap.
- `now` is a prop: the bar does not move by itself.

## Changelog

- 1.0.0 (2026-12-28)

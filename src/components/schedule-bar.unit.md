## What

A day as one line: the hours, the part that is over, and the meetings on it.

## Capabilities

- Each event is a button (`onEventClick`); `live` marks the one that is running.
- `day` and `actions` take kit buttons.
- A meeting begins at its time. The filled part ends with the running meeting, or at `now` when none is running.
- Scrolls sideways when there is no room.
- Optional tokens: `--sf-schedule-past` (falls back to `--sf-cta-bg`), `--sf-schedule-bg` (`--sf-surface-2`), `-line` (`--sf-border`),
  `-button-orb` (none, the round ground of the day's icon), `-button-bg` and `-track` (`--sf-surface`), `-next` (`--sf-surface`, a meeting to come), `-live` (`--sf-cta-bg-hover`), `-over` (`--sf-cta-bg`, a meeting that is over), `-over-backdrop` (none), `--sf-glass-backdrop`.
  Glass, each none without a value: `--sf-schedule-rim` (may be a gradient), `-shadow`, `-button-shadow`, `-track-shadow`, `-pill-shadow`.

## Use it when / do not use it when

- Use it in the frame, for one day with a few events.
- For a week, or to move events, use `EventCalendar`.

## Limitations

- Events that lie close together overlap.
- `now` is a prop: the bar does not move by itself.

## Changelog

- 1.2.0 (2026-12-29): a rim and shadows from the skin.
- 1.1.0 (2026-12-29): meetings begin at their time, ticks for the hours, a flat bar with tokens of its own.
- 1.0.0 (2026-12-28)

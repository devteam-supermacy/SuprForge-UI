"use client"
import { Avatar, Button } from "@solonomous/solonomous-supr-ui"
import type { CSSProperties, ReactNode } from "react"

export interface ScheduleEvent {
  id: string
  /** The hour as a number: 14.25 is a quarter past two. */
  at: number
  time: string
  note: string
  people: string[]
  live?: boolean
}
export interface ScheduleBarProps {
  title: string
  /** The day, for example a `Button` that opens a calendar. */
  day?: ReactNode
  events: ScheduleEvent[]
  /** First and last hour on the bar. */
  from: number
  to: number
  /** The hour it is now: the bar is filled up to it, or to the end of the meeting that is running. */
  now: number
  onEventClick?: (event: ScheduleEvent) => void
  /** Buttons after the bar. */
  actions?: ReactNode
  /** For layout only. */
  className?: string
}

/** The buttons in the bar are of the same make as the bar: here the kit's outlined button reads the bar's tokens. */
const BUTTONS =
  "[--sf-outline-bg:var(--sf-schedule-button-bg,var(--sf-surface))] " +
  "[--sf-outline-shadow:var(--sf-schedule-button-shadow,none)] [--sf-glass-button-shadow:var(--sf-schedule-button-shadow,none)] [--sf-glass-button-orb-shadow:none] [--sf-glass-button-bg:var(--sf-schedule-button-bg,var(--sf-surface))] " +
  "[--sf-glass-button-orb:var(--sf-schedule-button-orb,transparent)] [--sf-glass-button-rim:var(--sf-schedule-rim,transparent)] [--sf-weight-control:400] [--sf-border:var(--sf-schedule-line,var(--sf-border-subtle))]"

/** The rim may be a gradient, which a border cannot be: a filled layer, of which the mask leaves only the edge. */
const RIM =
  "relative before:pointer-events-none before:absolute before:-inset-px before:rounded-[inherit] before:p-px " +
  "before:[background:var(--sf-schedule-rim,transparent)] " +
  "before:[mask:linear-gradient(currentColor_0_0)_content-box_exclude,linear-gradient(currentColor_0_0)]"

/** Room at both ends, so that the first and the last hour are clear of the round corners. */
const END = 20

/** The hours: a high tick and a number each, low ticks between them. */
function Scale({ from, to, className }: { from: number; to: number; className: string }) {
  const span = to - from
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-y-0 start-0 w-[100cqw] ${className}`}>
      <div className="absolute inset-y-0" style={{ insetInline: END }}>
        <div
          className="absolute inset-x-0 top-[calc(50%+3px)] h-[3px] opacity-45 [background-image:repeating-linear-gradient(to_right,currentColor_0_1px,transparent_1px_var(--step))]"
          style={{ "--step": `${100 / (span * 10)}%` } as CSSProperties}
        />
        {Array.from({ length: span + 1 }, (_, i) => from + i).map((h) => (
          <span key={h} className="absolute inset-y-0" style={{ left: `${((h - from) / span) * 100}%` }}>
            <span
              className={`absolute top-0.5 text-[8px] leading-none whitespace-nowrap opacity-75 ${
                h === from ? "-translate-x-1/4" : h === to ? "-translate-x-3/4" : "-translate-x-1/2"
              }`}
            >
              {((h + 11) % 12) + 1}
              {h === from || h === to || h === 12 ? (h < 12 ? " am" : " pm") : ""}
            </span>
            <span className="absolute top-1/2 h-2 w-px bg-current" />
          </span>
        ))}
      </div>
    </div>
  )
}

/** The day as one line: the hours, what is over, and the meetings on it, each beginning at its time. */
export function ScheduleBar({ title, day, events, from, to, now, onEventClick, actions, className = "" }: ScheduleBarProps) {
  const place = (h: number) => {
    const part = (h - from) / (to - from)
    return `calc(${part * 100}% + ${END - part * END * 2}px)`
  }
  const running = events.some((event) => event.live)
  const past = (
    <span
      aria-hidden="true"
      className="rounded-pill absolute inset-0 overflow-hidden [background:var(--sf-schedule-past,var(--sf-cta-bg))] [box-shadow:var(--sf-schedule-track-shadow,none)]"
    >
      <Scale from={from} to={to} className="text-(color:--sf-cta-fg)" />
    </span>
  )
  return (
    <section
      data-slot="schedule-bar"
      aria-label={title}
      className={`rounded-pill flex min-w-0 items-center gap-2 border border-[color:var(--sf-schedule-line,var(--sf-border))] [background:var(--sf-schedule-bg,var(--sf-surface-2))] p-1.5 [box-shadow:var(--sf-schedule-shadow,none)] md:ps-6 [backdrop-filter:var(--sf-glass-backdrop,none)] ${RIM} ${BUTTONS} ${className}`}
    >
      <p className="me-3 text-lg whitespace-nowrap max-md:hidden">{title}</p>
      {day}
      <div className="rounded-pill min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]">
        <div className="rounded-pill @container relative isolate h-11 min-w-[760px] overflow-hidden bg-[var(--sf-schedule-track,var(--sf-surface))] [box-shadow:var(--sf-schedule-track-shadow,none)]">
          <Scale from={from} to={to} className="text-fg-muted" />
          {running ? null : (
            <div className="absolute inset-y-0 start-0" style={{ width: place(now) }}>
              {past}
            </div>
          )}
          <ul>
            {events.map((event) => (
              <li
                key={event.id}
                // the running one begins at the start of the bar: its ground is the part of the day that is over
                className={`absolute flex items-center ${event.live ? "inset-y-0 start-0 pe-1" : "inset-y-0 z-[1]"}`}
                style={event.live ? { paddingInlineStart: place(event.at), minWidth: place(now) } : { left: place(event.at) }}
              >
                {event.live ? past : null}
                <Button
                  variant="unstyled"
                  onClick={() => onEventClick?.(event)}
                  className={`rounded-pill relative flex h-[26px] cursor-pointer items-center gap-1 ps-px pe-2 text-xs whitespace-nowrap outline-none [box-shadow:var(--sf-schedule-pill-shadow,none)] focus-visible:[box-shadow:inset_0_0_0_2px_var(--sf-ring)] ${
                    event.live
                      ? "[background:var(--sf-schedule-live,var(--sf-cta-bg-hover))] text-(color:--sf-cta-fg)"
                      : event.at <= now
                        ? "[background:var(--sf-schedule-over,var(--sf-cta-bg))] text-(color:--sf-cta-fg) [backdrop-filter:var(--sf-schedule-over-backdrop,none)]"
                        : "text-fg bg-[var(--sf-schedule-next,var(--sf-surface))] [backdrop-filter:var(--sf-schedule-over-backdrop,none)]"
                  }`}
                >
                  <span className="flex -space-x-1">
                    {event.people.map((name) => (
                      <Avatar key={name} name={name} size="sm" tone="neutral" decorative />
                    ))}
                  </span>
                  <span className="font-medium">{event.time}</span>
                  <span className="text-[10px] opacity-65">{event.note}</span>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {actions}
    </section>
  )
}

"use client"
import { Avatar, Button } from "@solonomous/solonomous-supr-ui"
import type { ReactNode } from "react"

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
  /** The hour it is now: the bar is filled up to it. */
  now: number
  onEventClick?: (event: ScheduleEvent) => void
  /** Buttons after the bar. */
  actions?: ReactNode
  /** For layout only. */
  className?: string
}

const hour = (h: number) => `${((h + 11) % 12) + 1} ${h < 12 ? "am" : "pm"}`

/** The day as one line: the hours, what is over, and the meetings on it. */
export function ScheduleBar({ title, day, events, from, to, now, onEventClick, actions, className = "" }: ScheduleBarProps) {
  const place = (h: number) => `${((h - from) / (to - from)) * 100}%`
  const hours = Array.from({ length: to - from - 1 }, (_, i) => from + i + 1)
  return (
    <section
      data-slot="schedule-bar"
      aria-label={title}
      className={`rounded-pill flex min-w-0 items-center gap-2 border border-[color:var(--sf-glass-border,var(--sf-border))] bg-[var(--sf-glass-bg,var(--sf-surface))] p-1 ps-5 [backdrop-filter:var(--sf-glass-backdrop,none)] ${className}`}
    >
      <p className="me-2 text-sm whitespace-nowrap max-md:hidden">{title}</p>
      {day}
      <div className="rounded-pill min-w-0 flex-1 overflow-x-auto">
        <div className="rounded-pill bg-surface relative h-12 min-w-[680px] overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 start-0 [background:var(--sf-schedule-past,var(--sf-cta-bg))]"
            style={{ width: place(now) }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 [background-image:repeating-linear-gradient(to_right,var(--sf-border-strong)_0_1px,transparent_1px_9px)]"
          />
          {hours.map((h) => (
            <span
              key={h}
              aria-hidden="true"
              className={`absolute top-0.5 -translate-x-1/2 text-[9px] ${h <= now ? "text-(color:--sf-cta-fg)" : "text-fg-muted"}`}
              style={{ left: place(h) }}
            >
              {hour(h)}
            </span>
          ))}
          <ul>
            {events.map((event) => (
              <li key={event.id} className="absolute bottom-1 -translate-x-1/2" style={{ left: place(event.at) }}>
                <Button
                  variant="unstyled"
                  onClick={() => onEventClick?.(event)}
                  className={`rounded-pill focus-visible:ring-ring flex h-6 cursor-pointer items-center gap-1.5 ps-1 pe-3 text-xs whitespace-nowrap outline-none focus-visible:ring-2 ${
                    event.live
                      ? "[background:var(--sf-cta-bg-hover)] text-(color:--sf-cta-fg)"
                      : event.at <= now
                        ? "[background:var(--sf-schedule-past,var(--sf-cta-bg))] text-(color:--sf-cta-fg)"
                        : "bg-surface text-fg"
                  }`}
                >
                  <span className="flex -space-x-1.5">
                    {event.people.map((name) => (
                      <Avatar key={name} name={name} size="sm" tone="neutral" decorative />
                    ))}
                  </span>
                  <span className="font-medium">{event.time}</span>
                  <span>{event.note}</span>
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

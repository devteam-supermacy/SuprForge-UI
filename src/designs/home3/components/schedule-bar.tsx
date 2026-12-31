import { Button, cn } from "@solonomous/solonomous-supr-ui"
import type { ReactNode } from "react"

export interface ScheduleItem {
  id: string
  /** Start and end, in minutes since midnight. */
  from: number
  to: number
  title: string
  /** In front of the title: kit `Avatar`s. */
  icon?: ReactNode
}
export interface ScheduleBarProps {
  title: string
  /** Beside the title: a button with the day. */
  day?: ReactNode
  /** At the end of the bar: a kit `IconButton`. */
  action?: ReactNode
  items: ScheduleItem[]
  /** The stretch of the day that is shown, in minutes since midnight. */
  from: number
  to: number
  /** Marks this moment. */
  now?: number
  /** Times written on the bar where nothing is planned. */
  ticks?: number[]
  formatTime: (minutes: number) => string
  onSelect?: (item: ScheduleItem) => void
  /** For layout only. */
  className?: string
}

const DARK =
  "bg-[var(--sf-inverse,var(--sf-fg))] text-[color:var(--sf-on-inverse,var(--sf-bg))]"
/** Buttons on the dark ground write in its own colour. */
const ON_DARK =
  "[--sf-fg:var(--sf-on-inverse,var(--sf-bg))] [--sf-ring:var(--sf-on-inverse,var(--sf-bg))] [--sf-outline-bg:color-mix(in_oklab,var(--sf-on-inverse,var(--sf-bg))_10%,transparent)] [--sf-outline-shadow:0_0_#0000] " +
  "[--sf-surface-2:color-mix(in_oklab,var(--sf-on-inverse,var(--sf-bg))_22%,transparent)] [--sf-border:color-mix(in_oklab,var(--sf-on-inverse,var(--sf-bg))_16%,transparent)]"

/** The day as one dark bar: what is planned lies on a coloured track, and a mark shows the time now. */
export function ScheduleBar({
  title,
  day,
  action,
  items,
  from,
  to,
  now,
  ticks = [],
  formatTime,
  onSelect,
  className,
}: ScheduleBarProps) {
  const at = (minutes: number) => `${((minutes - from) / (to - from)) * 100}%`
  return (
    <section
      aria-label={title}
      data-slot="schedule-bar"
      className={cn("flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5 rounded-[28px] p-1 lg:flex-nowrap", DARK, className)}
    >
      <div className={cn("flex items-center gap-3 ps-4", ON_DARK)}>
        <h2 className="text-base whitespace-nowrap">{title}</h2>
        {day}
      </div>
      <div className="min-w-0 flex-1 overflow-x-auto rounded-pill max-lg:order-last max-lg:basis-full">
        <div className="rounded-pill relative h-12 min-w-[780px] [background:var(--sf-cta-bg)] text-(color:--sf-cta-fg)">
          {ticks.map((tick) => (
            <span
              key={tick}
              className="absolute inset-y-0 flex items-center border-s border-current/20 ps-3 text-xs whitespace-nowrap"
              style={{ left: at(tick) }}
            >
              {formatTime(tick)}
            </span>
          ))}
          <ul>
            {items.map((item) => {
              const open = now !== undefined && now >= item.from && now < item.to
              return (
                <li
                  key={item.id}
                  className="absolute inset-y-1"
                  style={{ left: at(item.from), width: `${((item.to - item.from) / (to - from)) * 100}%` }}
                >
                  <Button
                    variant="unstyled"
                    aria-label={`${item.title}, ${formatTime(item.from)} to ${formatTime(item.to)}${open ? ", now" : ""}`}
                    className={cn(
                      "rounded-pill focus-visible:ring-ring flex h-full w-full min-w-0 cursor-pointer items-center justify-start gap-2 px-1 text-xs outline-none focus-visible:ring-2",
                      open
                        ? "bg-[var(--sf-schedule-now-bg,var(--sf-on-inverse,var(--sf-bg)))] text-[color:var(--sf-schedule-now-fg,var(--sf-inverse,var(--sf-fg)))]"
                        : "border border-current/25"
                    )}
                    onClick={() => onSelect?.(item)}
                  >
                    {item.icon}
                    <span className="truncate pe-3">{item.title}</span>
                  </Button>
                </li>
              )
            })}
          </ul>
          {now === undefined ? null : (
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px bg-[var(--sf-schedule-now-fg,var(--sf-inverse,var(--sf-fg)))]" style={{ left: at(now) }}>
              <span className="rounded-control absolute top-0 left-1/2 -translate-x-1/2 bg-[var(--sf-schedule-now-fg,var(--sf-inverse,var(--sf-fg)))] px-1.5 py-0.5 text-[10px] leading-none whitespace-nowrap text-[color:var(--sf-schedule-now-bg,var(--sf-on-inverse,var(--sf-bg)))]">
                {formatTime(now)}
              </span>
            </div>
          )}
        </div>
      </div>
      {action ? <div className={cn("ms-auto", ON_DARK)}>{action}</div> : null}
    </section>
  )
}

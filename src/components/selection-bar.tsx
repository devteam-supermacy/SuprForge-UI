"use client"
import { Button, IconButton, cn } from "@solonomous/solonomous-supr-ui"
import { X } from "lucide-react"
import type { ReactNode } from "react"

export interface SelectionBarProps {
  /** How many are chosen. */
  count: number
  /** Default "selected". */
  text?: string
  onClear: () => void
  /** Offers to choose the rest too, such as those on other pages. Without it there is no such button. */
  onSelectAll?: () => void
  /** How many there would be then. */
  total?: number
  /** What can be done with them: kit `Button`s with `variant="chip"`, and `variant="danger"` for what cannot be undone. */
  children?: ReactNode
  /** For layout only. */
  className?: string
}

/** Inside the bar the kit's parts write in the colours of the inverse ground. */
const ON_INVERSE = [
  "text-[color:var(--sf-on-inverse,var(--sf-bg))] [--sf-fg:var(--sf-on-inverse,var(--sf-bg))] [--sf-ring:var(--sf-on-inverse,var(--sf-bg))]",
  "[--sf-surface-2:color-mix(in_oklab,var(--sf-on-inverse,var(--sf-bg))_16%,transparent)] [--sf-radius-chip:var(--sf-radius-pill)] [--sf-chip-border:transparent]",
  "[--sf-chip-fg:var(--sf-on-inverse,var(--sf-bg))] [--sf-chip-fill:color-mix(in_oklab,var(--sf-on-inverse,var(--sf-bg))_14%,transparent)]",
  "[--sf-chip-hover:color-mix(in_oklab,var(--sf-on-inverse,var(--sf-bg))_22%,transparent)]",
].join(" ")

/** Solid, or glass when the skin says so. */
const GROUND =
  "bg-[var(--sf-selection-bar-bg,var(--sf-inverse,var(--sf-fg)))] border [border-color:var(--sf-selection-bar-border,transparent)] " +
  "[box-shadow:var(--sf-selection-bar-shadow,var(--sf-shadow-3))] " +
  "[-webkit-backdrop-filter:var(--sf-selection-bar-backdrop,none)] [backdrop-filter:var(--sf-selection-bar-backdrop,none)]"

/** A bar at the bottom of the window with what can be done with the chosen rows. Draw it only while something is chosen. */
export function SelectionBar({ count, text = "selected", onClear, onSelectAll, total, children, className }: SelectionBarProps) {
  return (
    <div className={cn("pointer-events-none fixed start-[calc(1rem+var(--sf-frame-start,0px))] end-4 bottom-6 z-30 flex justify-center print:hidden", className)}>
      <div
        role="region"
        aria-label="Bulk actions"
        data-slot="selection-bar"
        className={cn(
          "pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-[var(--sf-selection-bar-radius,32px)] p-2.5",
          "transition-[translate,opacity] duration-[var(--sf-duration-slow)] ease-[var(--sf-ease)] starting:translate-y-6 starting:opacity-0 motion-reduce:transition-none",
          GROUND,
          ON_INVERSE
        )}
      >
        <div className="flex items-center gap-2.5 text-sm">
          <IconButton label="Clear selection" shape="pill" onClick={onClear}>
            <X aria-hidden />
          </IconButton>
          <span aria-live="polite" className="flex items-center gap-2.5 whitespace-nowrap">
            <span className="rounded-pill bg-surface-2 min-w-7 px-2 py-0.5 text-center text-xs tabular-nums">{count}</span>
            {text}
          </span>
          {onSelectAll ? (
            <Button variant="ghost" size="sm" shape="pill" onClick={onSelectAll}>
              Select all{total === undefined ? "" : ` ${total}`}
            </Button>
          ) : null}
        </div>
        {children ? <div className="flex flex-wrap items-center justify-center gap-1.5">{children}</div> : null}
      </div>
    </div>
  )
}

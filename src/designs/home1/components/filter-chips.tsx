"use client"

import { Button } from "@solonomous/solonomous-supr-ui/components/button"
import type { KeyboardEvent, ReactNode } from "react"

export interface FilterChip {
  value: string
  label: string
  /** An icon of `lucide-react`; it is drawn solid. */
  icon?: ReactNode
  /** Class of the small dot at the icon, a fill of the skin such as `bg-warning`. */
  mark?: string
}

export interface FilterChipsProps {
  /** Name of the group for a screen reader. */
  label: string
  items: FilterChip[]
  value: string
  onValueChange: (value: string) => void
  /** For layout only. */
  className?: string
}

const CHIP =
  "group/chip inline-flex h-control-md shrink-0 cursor-pointer items-center gap-1.5 px-3 text-xs whitespace-nowrap outline-none " +
  "rounded-[var(--sf-radius-chip,var(--sf-radius-pill))] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg " +
  "transition-[background-color,box-shadow,color] duration-(--sf-duration-fast) ease-sf"
const REST =
  "text-fg [background:var(--sf-filter-chip-bg,var(--sf-surface-2))] [box-shadow:var(--sf-filter-chip-shadow,none)] " +
  "hover:[background:var(--sf-filter-chip-hover,var(--sf-surface-3))]"
const CHOSEN =
  "text-(color:--sf-filter-chip-on-fill,var(--sf-on-fill)) [background:var(--sf-filter-chip-fill,var(--sf-fill))] [box-shadow:var(--sf-filter-chip-fill-shadow,none)]"

const STEP: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }

/** A row of soft pills with solid icons, of which one is chosen. */
export function FilterChips({ label, items, value, onValueChange, className = "" }: FilterChipsProps) {
  // one stop for Tab; the arrow keys go from chip to chip
  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    const chips = [...event.currentTarget.querySelectorAll<HTMLElement>("[aria-pressed]")]
    const at = chips.indexOf(event.target as HTMLElement)
    const to = event.key === "Home" ? 0 : event.key === "End" ? chips.length - 1 : at + (STEP[event.key] ?? 0)
    if (at < 0 || to === at) return
    event.preventDefault()
    chips[(to + chips.length) % chips.length]?.focus()
  }
  const stop = items.some((i) => i.value === value) ? value : items[0]?.value
  return (
    <div role="group" aria-label={label} onKeyDown={move} className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      {items.map((item) => {
        const chosen = item.value === value
        return (
          <Button
            key={item.value}
            variant="unstyled"
            aria-pressed={chosen}
            tabIndex={item.value === stop ? 0 : -1}
            className={`${CHIP} ${chosen ? CHOSEN : REST}`}
            onClick={() => onValueChange(item.value)}
          >
            {item.icon ? (
              <span aria-hidden="true" className="relative [&_svg]:size-3.5 [&_svg]:fill-current">
                {item.icon}
                {item.mark && !chosen ? <span className={`absolute -end-1 -top-0.5 size-1.5 rounded-full ${item.mark}`} /> : null}
              </span>
            ) : null}
            {item.label}
          </Button>
        )
      })}
    </div>
  )
}

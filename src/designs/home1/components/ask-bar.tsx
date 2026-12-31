"use client"
import { IconButton, Input, cn } from "@solonomous/solonomous-supr-ui"
import { useId, type ReactNode } from "react"

export interface AskBarProps {
  value: string
  onValueChange: (value: string) => void
  /** Enter, or the round button. Not called while the text is empty. */
  onSubmit: (text: string) => void
  placeholder?: string
  /** Name of the field and of the area for a screen reader. Default "Ask". */
  label?: string
  /** Icon of the round button. */
  icon: ReactNode
  /** Questions to choose from, above the bar: kit `Button`s with `variant="chip"`. */
  suggestions?: ReactNode
  /** Buttons at the end of the bar: kit `IconButton`s with `variant="outline"`. */
  actions?: ReactNode
  className?: string
}

/** The ground is named before the text colours below change: without `--sf-inverse` it is the page's own text colour. */
const GROUND = "[--ask-ground:var(--sf-inverse,var(--sf-fg))]"
/** Inside the bar the kit's parts write in the colours of the inverse ground. */
const ON_DARK = [
  "[--sf-inverse:var(--ask-ground)]",
  "[--sf-fg:var(--sf-on-inverse,var(--sf-bg))] [--sf-fg-muted:var(--sf-on-inverse,var(--sf-bg))] [--sf-fg-subtle:var(--sf-on-inverse,var(--sf-bg))]",
  "[--sf-border:color-mix(in_oklab,var(--sf-on-inverse,var(--sf-bg))_16%,transparent)] [--sf-surface-2:color-mix(in_oklab,var(--sf-on-inverse,var(--sf-bg))_14%,transparent)]",
  "[--sf-outline-bg:transparent] [--sf-ring:var(--sf-on-inverse,var(--sf-bg))] [--sf-radius-chip:var(--sf-radius-pill)]",
  "[--sf-chip-fill:var(--sf-ask-chip,color-mix(in_oklab,var(--sf-inverse,var(--sf-fg))_62%,transparent))] [--sf-chip-border:transparent] [--sf-chip-fg:var(--sf-on-inverse,var(--sf-bg))] [--sf-chip-hover:var(--sf-inverse,var(--sf-fg))]",
].join(" ")

/** A dark glass tray with a one-line prompt and questions to choose from. It is dark in light and in dark. */
export function AskBar({
  value,
  onValueChange,
  onSubmit,
  placeholder = "Ask anything",
  label = "Ask",
  icon,
  suggestions,
  actions,
  className,
}: AskBarProps) {
  const id = useId()
  return (
    <section
      data-slot="ask-bar"
      aria-label={label}
      className={cn(
        "rounded-[30px] p-2 print:hidden",
        "bg-[var(--sf-ask-tray,color-mix(in_oklab,var(--ask-ground)_56%,transparent))] [backdrop-filter:var(--sf-ask-backdrop,var(--sf-mat-backdrop-control,none))]",
        GROUND,
        className
      )}
    >
      <div className={cn("flex flex-col gap-2", ON_DARK)}>
        {suggestions ? (
          <div className="flex flex-wrap gap-1.5">{suggestions}</div>
        ) : null}
        <form
          className="rounded-pill bg-inverse focus-within:ring-ring flex h-14 items-center gap-1.5 px-1.5 focus-within:ring-2"
          onSubmit={(e) => {
            e.preventDefault()
            const text = value.trim()
            if (text) onSubmit(text)
          }}
        >
          <IconButton label={label} type="submit" variant="cta" size="lg" shape="pill">
            {icon}
          </IconButton>
          <label htmlFor={id} className="sr-only">
            {label}
          </label>
          <Input
            id={id}
            variant="bare"
            value={value}
            onChange={(e) => onValueChange(e.target.value)}
            placeholder={placeholder}
            className="h-full flex-1 text-center"
          />
          {actions}
        </form>
      </div>
    </section>
  )
}

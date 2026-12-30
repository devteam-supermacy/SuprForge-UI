import { cn } from "@solonomous/solonomous-supr-ui"
import type { ReactNode } from "react"

export interface SelectKeyProps {
  /** One or more kit `Select`s, or what holds them. */
  children: ReactNode
  /** For layout only. Without it the part takes no room of its own in the layout. */
  className?: string
}

/** The outer element reads the tokens, the inner one hands them on: a token cannot fall back to itself on one element. */
const READ =
  "[--select-key-bg:var(--sf-select-key-bg,var(--sf-field-fill,var(--sf-surface)))] [--select-key-fg:var(--sf-select-key-fg,var(--sf-fg))] " +
  "[--select-key-line:var(--sf-select-key-line,var(--sf-control-border))] [--select-key-shadow:var(--sf-select-key-shadow,var(--sf-field-shadow,0_0_#0000))]"
const HAND_ON =
  "[--sf-field-bg:var(--select-key-bg)] [--sf-fg:var(--select-key-fg)] [--sf-fg-subtle:var(--select-key-fg)] " +
  "[--sf-control-border:var(--select-key-line)] [--sf-field-shadow:var(--select-key-shadow)]"

/** Gives the kit's `Select` the look of a key instead of a field. Without the tokens it is the plain `Select`. */
export function SelectKey({ children, className = "contents" }: SelectKeyProps) {
  return (
    <div data-slot="select-key" className={cn(READ, className)}>
      <div className={cn("contents", HAND_ON)}>{children}</div>
    </div>
  )
}

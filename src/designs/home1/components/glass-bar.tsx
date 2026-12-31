import type { ReactNode } from "react"

export interface GlassBarProps {
  /** One row of controls: `Tabs` or `ToggleGroup`, `variant="pill"`. */
  children: ReactNode
  /** One small round button after the row, such as its settings: `IconButton`, `size="sm"`, `variant="ghost"`. */
  end?: ReactNode
  /** For layout only. */
  className?: string
}

/** The fill of the bar inside is taken away, so that there is one pane and not two. */
const PANE =
  "w-fit max-w-full [--sf-segment-track:transparent] rounded-[var(--sf-glass-bar-radius,var(--sf-radius-pill))] " +
  "border [border-color:var(--sf-glass-bar-border,transparent)] bg-[var(--sf-glass-bar-bg,var(--sf-surface-2))] " +
  "[box-shadow:var(--sf-glass-bar-shadow,none)] [--sf-selected-shadow:var(--sf-glass-bar-pill-shadow,var(--sf-shadow-1))] " +
  "[font-family:var(--sf-glass-bar-font,inherit)] [--sf-weight-control:var(--sf-glass-bar-weight,500)] [--sf-tabs-pill-text:var(--sf-glass-bar-text,var(--sf-text-sm))] " +
  "[-webkit-backdrop-filter:var(--sf-glass-bar-backdrop,none)] [backdrop-filter:var(--sf-glass-bar-backdrop,none)]"

/** A pane of glass around a row of tabs. */
export function GlassBar({ children, end, className = "" }: GlassBarProps) {
  return (
    <div className={`${PANE} ${end ? "flex items-center pe-1" : ""} ${className}`}>
      {children}
      {end}
    </div>
  )
}

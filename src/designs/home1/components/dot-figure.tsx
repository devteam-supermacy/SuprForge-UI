import type { ReactNode } from "react"

export interface DotFigureProps {
  children: ReactNode
  size?: "sm" | "md" | "lg"
  /** For layout only. */
  className?: string
}

const SIZE = { sm: "text-[30px]", md: "text-[40px]", lg: "text-[52px]" } as const

/** A big figure in the skin's figure font. */
export function DotFigure({ children, size = "md", className = "" }: DotFigureProps) {
  return (
    <span
      data-slot="dot-figure"
      className={`leading-none tracking-tight [font-family:var(--sf-font-figure,var(--sf-font-display))] [font-weight:var(--sf-figure-weight,400)] ${SIZE[size]} ${className}`}
    >
      {children}
    </span>
  )
}

import { cn } from "@solonomous/solonomous-supr-ui"

export interface LevelDotsProps {
  /** How many of the five dots are filled, 0 to 5. */
  value: number
  /** Said by a screen reader in place of the dots, such as "82% done". */
  label: string
  /** For layout only. */
  className?: string
}

const FILLED = [
  "bg-[var(--sf-level-1,var(--sf-danger))]",
  "bg-[var(--sf-level-2,var(--sf-warning))]",
  "bg-[var(--sf-level-3,var(--sf-warning))]",
  "bg-[var(--sf-level-4,var(--sf-success))]",
  "bg-[var(--sf-level-5,var(--sf-success))]",
]

/** Five dots from low to high. Each step has its own colour. */
export function LevelDots({ value, label, className }: LevelDotsProps) {
  return (
    <span
      role="img"
      aria-label={label}
      data-slot="level-dots"
      className={cn("rounded-pill bg-surface-2 inline-flex items-center gap-1 p-1.5", className)}
    >
      {FILLED.map((fill, i) => (
        <span key={fill} className={cn("size-2 rounded-full", i < value ? fill : "bg-border-strong")} />
      ))}
    </span>
  )
}

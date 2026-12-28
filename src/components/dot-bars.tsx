export interface DotBarsProps {
  /** One column per value, from 0 to `rows`. */
  values: number[]
  /** Dots in a full column. Default 5. */
  rows?: number
  /** What the picture says, for a screen reader. */
  label: string
  /** For layout only. */
  className?: string
}

/** A small bar chart of dots, in the colour of the text around it. */
export function DotBars({ values, rows = 5, label, className = "" }: DotBarsProps) {
  const step = 4
  return (
    <svg
      data-slot="dot-bars"
      role="img"
      aria-label={label}
      viewBox={`0 0 ${values.length * step} ${rows * step}`}
      className={`block w-full fill-current ${className}`}
    >
      {values.flatMap((value, x) =>
        Array.from({ length: rows }, (_, y) => (
          <circle
            key={`${x}-${y}`}
            cx={x * step + step / 2}
            cy={(rows - y) * step - step / 2}
            r={1.3}
            opacity={y < Math.round(value) ? 1 : 0.16}
          />
        ))
      )}
    </svg>
  )
}

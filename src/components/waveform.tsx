export interface WaveformProps {
  /** Loudness of each stroke, 0 to 1. */
  values: number[]
  /** For layout only. */
  className?: string
}

/** The strokes of a voice. A picture only: the words beside it say who speaks. */
export function Waveform({ values, className = "" }: WaveformProps) {
  return (
    <span data-slot="waveform" aria-hidden="true" className={`flex h-6 items-center gap-0.5 ${className}`}>
      {values.map((value, i) => (
        <span key={i} className="w-0.5 rounded-full bg-current" style={{ height: `${Math.max(8, value * 100)}%` }} />
      ))}
    </span>
  )
}

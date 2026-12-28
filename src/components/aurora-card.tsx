import type { ReactNode } from "react"

export type AuroraTone = "plain" | "rose" | "sky" | "amber" | "meadow" | "mist"

export interface AuroraCardProps {
  /** `plain` is a frosted pane; every other tone is a glowing ground of the skin. */
  tone?: AuroraTone
  /** Name of the card for a screen reader. */
  label: string
  children: ReactNode
  /** For layout only. */
  className?: string
}

const GROUND: Record<Exclude<AuroraTone, "plain">, string> = {
  rose: "before:[background:var(--sf-aurora-rose,var(--sf-fill))] [--glow-edge:var(--sf-aurora-rose-edge,var(--sf-fg))]",
  sky: "before:[background:var(--sf-aurora-sky,var(--sf-fill))] [--glow-edge:var(--sf-aurora-sky-edge,var(--sf-fg))]",
  amber: "before:[background:var(--sf-aurora-amber,var(--sf-fill))] [--glow-edge:var(--sf-aurora-amber-edge,var(--sf-fg))]",
  meadow: "before:[background:var(--sf-aurora-meadow,var(--sf-fill))] [--glow-edge:var(--sf-aurora-meadow-edge,var(--sf-fg))]",
  mist: "before:[background:var(--sf-aurora-mist,var(--sf-fill))] [--glow-edge:var(--sf-aurora-mist-edge,var(--sf-fg))]",
}
const PLAIN =
  "bg-[var(--sf-glass-bg,var(--sf-surface))] border-[color:var(--sf-glass-border,var(--sf-border))] [box-shadow:var(--sf-glass-shadow,var(--sf-shadow-1))] " +
  "[-webkit-backdrop-filter:var(--sf-glass-backdrop,none)] [backdrop-filter:var(--sf-glass-backdrop,none)]"

/** The lights lie at the back and are blurred, as if seen through glass; the edge is a lighter tone of the same colour. */
const GLOW = [
  "rounded-[var(--sf-glow-radius,var(--sf-radius-card))] border-[color:var(--sf-border)] [box-shadow:var(--sf-glow-shadow,none)]",
  // larger than the card, so that the blur does not fade at its edge
  "before:absolute before:-inset-5 before:-z-20 before:content-[''] before:[filter:var(--sf-glow-blur,none)]",
].join(" ")

/** On a glowing ground the kit's parts write in one colour, and their fills are glass in the colour of the card. */
const ON_GLOW = [
  "text-fg",
  "[--sf-fg:var(--sf-on-aurora,var(--sf-on-fill))] [--sf-fg-muted:var(--sf-fg)] [--sf-fg-subtle:var(--sf-fg)] [--sf-ring:var(--sf-fg)] [--sf-accent:var(--sf-fg)]",
  "[--sf-border:color-mix(in_oklab,var(--glow-edge)_45%,transparent)] [--sf-control-border:color-mix(in_oklab,var(--glow-edge)_60%,transparent)] [--sf-track:color-mix(in_oklab,var(--glow-edge)_45%,transparent)]",
  "[--sf-outline-bg:color-mix(in_oklab,var(--glow-edge)_12%,transparent)] [--sf-surface-2:color-mix(in_oklab,var(--glow-edge)_12%,transparent)] [--sf-field-fill:color-mix(in_oklab,var(--glow-edge)_12%,transparent)]",
  "[--sf-selected-bg:color-mix(in_oklab,var(--sf-inverse,var(--sf-fill))_30%,transparent)] [--sf-selected-fg:var(--sf-fg)] [--sf-mark-ring:var(--sf-fg)]",
  "[--sf-overlay:var(--sf-inverse,var(--sf-fill))] [--sf-chart-1:var(--sf-fg)] [--sf-chart-3:color-mix(in_oklab,var(--sf-fg)_55%,transparent)]",
].join(" ")

/** A card that is a frosted pane, or a glowing one for the few that need attention. */
export function AuroraCard({ tone = "plain", label, children, className = "" }: AuroraCardProps) {
  return (
    <section
      data-slot="aurora-card"
      data-tone={tone}
      aria-label={label}
      className={`relative isolate overflow-hidden border ${tone === "plain" ? `rounded-card ${PLAIN}` : `${GLOW} ${GROUND[tone]} ${ON_GLOW}`} ${className}`}
    >
      {children}
    </section>
  )
}

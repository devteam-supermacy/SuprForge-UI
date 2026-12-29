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
  rose: "before:[background:var(--sf-aurora-rose,var(--sf-fill))] [--glow-edge:var(--sf-aurora-rose-edge,var(--sf-fg))] [--glow-pane:var(--sf-aurora-rose-pane,color-mix(in_oklab,var(--glow-edge)_var(--sf-glow-pane,15%),transparent))]",
  sky: "before:[background:var(--sf-aurora-sky,var(--sf-fill))] [--glow-edge:var(--sf-aurora-sky-edge,var(--sf-fg))] [--glow-pane:var(--sf-aurora-sky-pane,color-mix(in_oklab,var(--glow-edge)_var(--sf-glow-pane,15%),transparent))]",
  amber: "before:[background:var(--sf-aurora-amber,var(--sf-fill))] [--glow-edge:var(--sf-aurora-amber-edge,var(--sf-fg))] [--glow-pane:var(--sf-aurora-amber-pane,color-mix(in_oklab,var(--glow-edge)_var(--sf-glow-pane,15%),transparent))]",
  meadow: "before:[background:var(--sf-aurora-meadow,var(--sf-fill))] [--glow-edge:var(--sf-aurora-meadow-edge,var(--sf-fg))] [--glow-pane:var(--sf-aurora-meadow-pane,color-mix(in_oklab,var(--glow-edge)_var(--sf-glow-pane,15%),transparent))]",
  mist: "before:[background:var(--sf-aurora-mist,var(--sf-fill))] [--glow-edge:var(--sf-aurora-mist-edge,var(--sf-fg))] [--glow-pane:var(--sf-aurora-mist-pane,color-mix(in_oklab,var(--glow-edge)_var(--sf-glow-pane,15%),transparent))]",
}
const PLAIN =
  "bg-[var(--sf-glass-bg,var(--sf-surface))] border-[color:var(--sf-glass-border,var(--sf-border))] [box-shadow:var(--sf-glass-shadow,var(--sf-shadow-1))] " +
  "[-webkit-backdrop-filter:var(--sf-glass-backdrop,none)] [backdrop-filter:var(--sf-glass-backdrop,none)]"

/** The lights lie at the back and are blurred, as if seen through glass; the edge is a lighter tone of the same colour. */
const GLOW = [
  "rounded-[var(--sf-glow-radius,var(--sf-radius-card))] [corner-shape:var(--sf-glow-corner,round)] after:[corner-shape:inherit] border-[color:var(--sf-border)] [box-shadow:var(--sf-glow-shadow,none)]",
  // larger than the card, so that the blur does not fade at its edge
  "before:absolute before:-inset-5 before:-z-20 before:content-[''] before:[filter:var(--sf-glow-blur,none)]",
  // the shine of the glass, in the card's own light tone; none without the token
  "after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-[inherit] after:content-['']",
  // the rim of the glass: a light line on top and a soft light along the edge
  "after:[box-shadow:inset_0_1px_0_color-mix(in_oklab,var(--glow-edge)_var(--sf-glow-rim,0%),transparent),inset_0_0_12px_color-mix(in_oklab,var(--glow-edge)_calc(var(--sf-glow-rim,0%)*0.4),transparent)]",
  "after:[background:linear-gradient(135deg,color-mix(in_oklab,var(--glow-edge)_var(--sf-glow-sheen,0%),transparent),color-mix(in_oklab,var(--glow-edge)_calc(var(--sf-glow-sheen,0%)*0.3),transparent)_22%,transparent_60%)]",
].join(" ")

/** On a glowing ground the kit's parts write in one colour, and their fills are glass in the colour of the card. */
const ON_GLOW = [
  "text-fg [text-shadow:var(--sf-glow-text-shadow,none)]",
  "[--sf-fg:var(--sf-on-aurora,var(--sf-on-fill))] [--sf-fg-muted:var(--sf-fg)] [--sf-fg-subtle:var(--sf-fg)] [--sf-ring:var(--sf-fg)] [--sf-accent:var(--sf-fg)]",
  "[--sf-border:color-mix(in_oklab,var(--glow-edge)_var(--sf-glow-line,45%),transparent)] [--sf-control-border:color-mix(in_oklab,var(--glow-edge)_var(--sf-glow-line,60%),transparent)] [--sf-track:color-mix(in_oklab,var(--glow-edge)_45%,transparent)]",
  "[--sf-outline-bg:var(--glow-pane)] [--sf-surface-2:color-mix(in_oklab,var(--sf-inverse,var(--sf-fill))_22%,transparent)] [--sf-field-fill:var(--glow-pane)]",
  "[--sf-selected-bg:color-mix(in_oklab,var(--sf-inverse,var(--sf-fill))_30%,transparent)] [--sf-selected-fg:var(--sf-fg)] [--sf-mark-ring:var(--sf-fg)]",
  // the small panes on it: light falls across them, so their edge shines at the top left and the bottom right
  "[--glow-light:color-mix(in_oklab,var(--glow-edge)_calc(var(--sf-glow-rim,0%)*1.25),transparent)] [--sf-field-shadow:inset_1px_1px_0_var(--glow-light),inset_-1px_-1px_0_var(--glow-light),0_0_12px_color-mix(in_oklab,var(--glow-edge)_calc(var(--sf-glow-rim,0%)*0.25),transparent)] [--sf-outline-shadow:var(--sf-field-shadow)] [--sf-disc-shadow:inset_0_0_10px_color-mix(in_oklab,var(--glow-edge)_calc(var(--sf-glow-rim,0%)*0.3),transparent)]",
  "[--sf-disc-bg:linear-gradient(135deg,color-mix(in_oklab,var(--glow-edge)_16%,transparent),color-mix(in_oklab,var(--glow-edge)_4%,transparent))] [--sf-disc-border:color-mix(in_oklab,var(--glow-edge)_34%,transparent)]",
  // the ground of an avatar; its words are dark on the light ground of the skin
  "[&_[data-slot=avatar]]:[--sf-surface-2:var(--sf-portrait-bg,var(--sf-surface-3))] [&_[data-slot=avatar]]:[--sf-fg-muted:var(--sf-portrait-fg,var(--sf-fg))] [&_[data-slot=avatar]]:[text-shadow:none]",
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

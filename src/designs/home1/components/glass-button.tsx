import type { ReactNode } from "react"
import { Button, type ButtonProps } from "@solonomous/solonomous-supr-ui/components/button"

export interface GlassButtonProps extends Pick<
  ButtonProps,
  "children" | "disabled" | "onClick" | "render" | "type" | "aria-label" | "aria-expanded" | "aria-haspopup" | "ref"
> {
  /** An icon of `lucide-react`. It is decoration: the words say what the button does. */
  icon: ReactNode
  /** `md` or `lg`: the height of the kit's buttons of that size. */
  size?: "md" | "lg"
  /** For layout only. */
  className?: string
}

const PILL =
  "relative inline-flex shrink-0 cursor-pointer items-center whitespace-nowrap select-none text-fg outline-none [&_svg]:size-4 " +
  "rounded-[var(--sf-glass-button-radius,var(--sf-radius-pill))] [font-weight:var(--sf-weight-control,500)] " +
  "[background:var(--sf-glass-button-bg,var(--sf-outline-bg,transparent))] hover:[background:var(--sf-glass-button-hover,var(--sf-surface-2))] " +
  "[box-shadow:var(--sf-glass-button-shadow,var(--sf-outline-shadow,none))] " +
  "[-webkit-backdrop-filter:var(--sf-glass-button-backdrop,none)] [backdrop-filter:var(--sf-glass-button-backdrop,none)] " +
  "focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 " +
  "aria-disabled:pointer-events-none aria-disabled:opacity-50"

/** The rim may be a gradient, which a border cannot be: a filled layer, of which the mask leaves only the edge. */
const RIM =
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:p-[var(--sf-glass-button-rim-width,1px)] " +
  "before:[background:var(--sf-glass-button-rim,var(--sf-border))] " +
  "before:[mask:linear-gradient(currentColor_0_0)_content-box_exclude,linear-gradient(currentColor_0_0)]"

/** The round light the icon stands on. */
const ORB =
  "grid aspect-square h-full shrink-0 place-items-center rounded-[inherit] " +
  "[background:var(--sf-glass-button-orb,var(--sf-surface-2))] [box-shadow:var(--sf-glass-button-orb-shadow,none)]"

const SIZE = {
  md: "h-control-md gap-2.5 p-[4px] pe-5 [font-size:var(--sf-control-text,var(--sf-text-sm))]",
  lg: "h-control-lg gap-3 p-[4px] pe-6 [font-size:var(--sf-text-base)]",
} as const

/** A pane of glass with words on it, its icon on a round light: light falls across it, so its rim is bright at two corners. */
export function GlassButton({ icon, size = "md", className = "", children, ...props }: GlassButtonProps) {
  return (
    <Button variant="unstyled" className={`${PILL} ${RIM} ${SIZE[size]} ${className}`} {...props}>
      <span aria-hidden="true" className={ORB}>
        {icon}
      </span>
      {children}
    </Button>
  )
}

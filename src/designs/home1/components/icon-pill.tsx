import type { ReactNode } from "react"

export interface IconPillProps {
  /** An icon of `lucide-react`, on the round light in front. */
  icon: ReactNode
  /** An `Input` with `variant="bare"` and a name of its own. */
  children: ReactNode
  /** For layout only. */
  className?: string
}

const PILL =
  "relative flex h-control-lg w-full min-w-0 cursor-text items-center gap-3 rounded-pill p-[5px] pe-4 " +
  "[background:var(--sf-search-bg,var(--sf-field-fill,var(--sf-surface)))] hover:[background:var(--sf-search-hover,var(--sf-search-bg,var(--sf-field-fill,var(--sf-surface))))] " +
  "[box-shadow:var(--sf-search-shadow,var(--sf-field-shadow,none))] " +
  "[-webkit-backdrop-filter:var(--sf-search-backdrop,none)] [backdrop-filter:var(--sf-search-backdrop,none)] " +
  "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:disabled]:opacity-50 " +
  "has-[[aria-invalid=true]]:[--sf-search-rim:var(--sf-danger-border,var(--sf-danger))]"

/** The rim may be a gradient, which a border cannot be: a filled layer, of which the mask leaves only the edge. */
const RIM =
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:p-[var(--sf-search-rim-width,1px)] " +
  "before:[background:var(--sf-search-rim,var(--sf-control-border))] " +
  "before:[mask:linear-gradient(currentColor_0_0)_content-box_exclude,linear-gradient(currentColor_0_0)]"

/** The glass pill around a field, an icon on a round light in front. Pressing it anywhere starts the typing. */
export function IconPill({ icon, children, className = "" }: IconPillProps) {
  return (
    <label className={`${PILL} ${RIM} ${className}`}>
      <span
        aria-hidden="true"
        className="text-fg grid aspect-square h-full shrink-0 place-items-center rounded-full [background:var(--sf-search-orb,var(--sf-surface-2))] [box-shadow:var(--sf-search-orb-shadow,none)] [&_svg]:size-4"
      >
        {icon}
      </span>
      {children}
    </label>
  )
}

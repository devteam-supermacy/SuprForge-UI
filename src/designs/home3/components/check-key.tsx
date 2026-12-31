import { cn } from "@solonomous/solonomous-supr-ui"
import { Check } from "lucide-react"
import type { ReactNode } from "react"

export interface CheckKeyProps {
  /** One kit `Checkbox`, without a `label`; give it an `aria-label` when there is no `label` here either. */
  children: ReactNode
  /** The words beside it. */
  label?: ReactNode
  /** For layout only. */
  className?: string
}

/** The key itself. It is drawn around the kit's box and follows its state. */
const KEY =
  "relative inline-grid size-[var(--sf-check-key-size,1rem)] shrink-0 place-items-center rounded-[var(--sf-check-key-radius,4px)] border transition-[box-shadow,border-color] duration-[var(--sf-duration-fast)] " +
  "[border-color:var(--sf-check-key-line,var(--sf-control-border))] [background:var(--sf-check-key-bg,var(--sf-surface))] [box-shadow:var(--sf-check-key-shadow,none)] " +
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring has-data-[disabled]:opacity-50"
const ON =
  "has-data-[checked]:[border-color:var(--sf-check-key-line-on,var(--sf-accent))] has-data-[checked]:[background:var(--sf-fill,var(--sf-accent))] has-data-[checked]:[box-shadow:var(--sf-check-key-shadow-on,none)] " +
  "has-data-[indeterminate]:[border-color:var(--sf-check-key-line-on,var(--sf-accent))] has-data-[indeterminate]:[background:var(--sf-fill,var(--sf-accent))] has-data-[indeterminate]:[box-shadow:var(--sf-check-key-shadow-on,none)]"
/** The kit's own box lies in it unseen: only its tick shows. */
const UNSEEN = "[--sf-surface:transparent] [--sf-control-border:transparent] [--sf-accent:transparent] [--sf-fill:transparent] [--sf-ring:transparent]"

/** Gives the kit's `Checkbox` a size, a corner and a shadow that a skin can choose. Without the tokens it looks like the plain one. */
export function CheckKey({ children, label, className }: CheckKeyProps) {
  return (
    <label
      data-slot="check-key"
      className={cn("text-fg inline-flex w-fit cursor-pointer items-center gap-2.5 align-middle text-sm has-data-[disabled]:cursor-not-allowed", className)}
    >
      <span className={cn("group/key", KEY, ON)}>
        <Check
          aria-hidden
          strokeWidth={3}
          className="text-fg-muted pointer-events-none absolute size-3 opacity-[var(--sf-check-key-rest,0)] group-has-data-[checked]/key:hidden group-has-data-[indeterminate]/key:hidden"
        />
        <span className={cn("-m-px inline-flex", UNSEEN)}>{children}</span>
      </span>
      {label}
    </label>
  )
}

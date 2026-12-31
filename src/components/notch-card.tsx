import { cn } from "@solonomous/solonomous-supr-ui"
import type { ReactNode } from "react"

export type NotchCardTone = "surface" | "raised" | "accent" | "inverse"
export interface NotchCardProps {
  /** Round buttons in the cut of the corner: kit `IconButton`s. Without them the card has no cut. */
  actions?: ReactNode
  /** Beside the cut: a face and a name, or a small title. */
  header?: ReactNode
  children: ReactNode
  /** `surface` (default), `raised` for a step nearer, `accent` for the one card that comes next, `inverse` for one that stands against the page. */
  tone?: NotchCardTone
  /** `section` with a `label` makes the card a named area. Default `div`. */
  as?: "div" | "section" | "article" | "li"
  /** The name of the card for a screen reader. */
  label?: string
  /** For layout only. */
  className?: string
  bodyClassName?: string
}

/** On a coloured ground the kit's parts inside write in one colour: lines, quiet text and fields are mixed from it. */
const ON_COLOUR =
  "text-fg [--sf-fg:var(--notch-on)] [--sf-ring:var(--notch-on)] " +
  "[--sf-fg-muted:color-mix(in_oklab,var(--notch-on)_74%,var(--notch-fill))] [--sf-fg-subtle:color-mix(in_oklab,var(--notch-on)_74%,var(--notch-fill))] " +
  "[--sf-border:color-mix(in_oklab,var(--notch-on)_18%,transparent)] [--sf-border-strong:color-mix(in_oklab,var(--notch-on)_30%,transparent)] " +
  "[--sf-surface-2:color-mix(in_oklab,var(--notch-on)_12%,var(--notch-fill))] [--sf-surface-3:color-mix(in_oklab,var(--notch-on)_20%,var(--notch-fill))] " +
  "[--sf-control-border:color-mix(in_oklab,var(--notch-on)_55%,var(--notch-fill))] [--sf-field-fill:var(--notch-key-bg,transparent)] [--sf-outline-bg:var(--notch-key-bg,transparent)] [--sf-outline-shadow:var(--notch-key-shadow,0_0_#0000)] " +
  "[--sf-segment-fg:var(--notch-on)] [--sf-chip-fg:var(--notch-on)] [--sf-accent:var(--notch-on)] " +
  "[--sf-inverse:var(--notch-on)] [--sf-on-inverse:var(--notch-fill)] " +
  "[--sf-chart-1:var(--notch-on)] [--sf-chart-3:color-mix(in_oklab,var(--notch-on)_32%,var(--notch-fill))]"

const TONE: Record<NotchCardTone, { fill: string; on: string }> = {
  surface: { fill: "[--notch-fill:var(--sf-surface)]", on: "text-fg" },
  raised: {
    fill: "[--notch-fill:var(--sf-notch-raised,var(--sf-surface))] [--notch-on:var(--sf-fg)] [--notch-key-bg:var(--sf-notch-raised-key-bg,transparent)] [--notch-key-shadow:var(--sf-notch-raised-key-shadow,0_0_#0000)]",
    on: ON_COLOUR,
  },
  accent: {
    fill: "[--notch-fill:var(--sf-notch-accent,var(--sf-accent-soft))] [--notch-on:var(--sf-notch-on-accent,var(--sf-accent-text))] [--notch-key-bg:var(--sf-notch-accent-key-bg,transparent)] [--notch-key-shadow:var(--sf-notch-accent-key-shadow,0_0_#0000)]",
    on: ON_COLOUR,
  },
  inverse: {
    fill: "[--notch-fill:var(--sf-inverse,var(--sf-fg))] [--notch-on:var(--sf-on-inverse,var(--sf-bg))]",
    on: ON_COLOUR,
  },
}

/**
 * The buttons in the cut can have a look of their own. The card reads the tokens, the row of buttons hands them on: a token cannot
 * fall back to itself on one element.
 */
const ACTION_LOOK =
  "[--notch-action-bg:var(--sf-notch-action-bg,var(--sf-outline-bg,transparent))] [--notch-action-hover:var(--sf-notch-action-hover,var(--sf-surface-2))] " +
  "[--notch-action-line:var(--sf-notch-action-line,var(--sf-border))] [--notch-action-shadow:var(--sf-notch-action-shadow,var(--sf-outline-shadow,0_0_#0000))]"
const ON_ACTIONS =
  "[--sf-outline-bg:var(--notch-action-bg)] [--sf-surface-2:var(--notch-action-hover)] [--sf-border:var(--notch-action-line)] [--sf-outline-shadow:var(--notch-action-shadow)]"

/** Rounds the inner corner, where the edge of the head meets the top of the body. */
const INNER_CORNER =
  "relative after:absolute after:bottom-px after:left-full after:size-5 after:content-[''] " +
  "after:[background:radial-gradient(circle_at_100%_0,transparent_19.5px,var(--notch-fill)_20px)]"

/** A card with a cut in its upper corner. The buttons lie in the cut, on whatever is behind the card. */
export function NotchCard({
  actions,
  header,
  children,
  tone = "surface",
  as: Tag = "div",
  label,
  className,
  bodyClassName,
}: NotchCardProps) {
  const { fill, on } = TONE[tone]
  if (!actions)
    return (
      <Tag data-slot="notch-card" aria-label={label} className={cn("flex min-w-0 flex-col", fill, className)}>
        {/* an element of its own: on one element `inverse` would read the very tokens it sets */}
        <div className={cn("flex min-w-0 flex-1 flex-col rounded-card [background:var(--notch-fill)]", on)}>
          {header ? <div className="px-5 pt-4">{header}</div> : null}
          <div className={cn("flex min-w-0 flex-1 flex-col px-5 pt-4 pb-5", bodyClassName)}>{children}</div>
        </div>
      </Tag>
    )
  return (
    <Tag data-slot="notch-card" aria-label={label} className={cn("flex min-w-0 flex-col", fill, ACTION_LOOK, className)}>
      <div className="flex">
        <div className={cn("-mb-px h-[51px] min-w-0 flex-1 rounded-t-(--sf-radius-card) px-5 pt-4 [background:var(--notch-fill)]", INNER_CORNER, on)}>
          {header}
        </div>
        <div className={cn("flex shrink-0 gap-1 pb-1.5 ps-1.5", ON_ACTIONS)}>{actions}</div>
      </div>
      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col rounded-b-(--sf-radius-card) rounded-tr-(--sf-radius-card) px-5 pt-4 pb-5 [background:var(--notch-fill)]",
          on,
          bodyClassName
        )}
      >
        {children}
      </div>
    </Tag>
  )
}

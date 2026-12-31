"use client"
import { Button, IconButton, cn } from "@solonomous/solonomous-supr-ui"
import { Menu } from "lucide-react"
import type { CSSProperties, ReactElement, ReactNode } from "react"

export interface SideNavItem {
  id: string
  label: string
  href: string
  icon: ReactNode
  /** The link to draw, such as `next/link`. Without it a plain link to `href`. */
  render?: ReactElement
}

export interface SideNavProps {
  items: readonly SideNavItem[]
  /** The open page. The notch slides to it. */
  value?: string | null
  /** Said by the menu button. What is drawn follows `data-side-nav="open"` on `<html>`, so that it is right at the first paint. */
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Name of the menu for a screen reader. Default "Main". */
  label?: string
  /** On top while it is narrow: a mark of 40 px. */
  brand?: ReactNode
  /** On top while it is wide: a large picture, a name and a line below it. */
  picture?: ReactNode
  name?: ReactNode
  detail?: ReactNode
  /** Below the entries, only while it is wide and there is room. */
  extra?: ReactNode
  /** At the bottom: kit `IconButton`s with `variant="ghost"`. A column while narrow, a row while wide. */
  actions?: ReactNode
  /** For layout only. */
  className?: string
}

/** Narrow and wide. `--at` is where the entries begin; an entry and the notch are 44 px high. */
const SIZE =
  "[--w:var(--sf-side-nav-w,72px)] [--at:112px] [--shown:0] in-data-[side-nav=open]:[--w:var(--sf-side-nav-w-open,248px)] in-data-[side-nav=open]:[--at:216px] in-data-[side-nav=open]:[--shown:1]"

/** On the bar the kit's parts write in its own colours. */
const ON_BAR = "[--sf-fg:var(--sf-side-nav-fg,var(--sf-on-inverse,var(--sf-bg)))] [--sf-ring:var(--sf-side-nav-fg,var(--sf-on-inverse,var(--sf-bg)))] [--sf-surface-2:color-mix(in_oklab,var(--sf-side-nav-fg,var(--sf-on-inverse,var(--sf-bg)))_16%,transparent)]"

const MOVE = "duration-[var(--sf-duration-slow)] ease-[var(--sf-ease)] motion-reduce:transition-none"

/**
 * The bar with a piece cut out of it at `--y`: a round end, a straight part to the edge, and two hollow corners where it meets the
 * edge. It is a real cut (a mask, only its opacity counts), so any ground shows through, also a gradient.
 */
const CUT: CSSProperties = (() => {
  const solid = "linear-gradient(currentColor 0 0)"
  const image = [
    "radial-gradient(circle at 100% 50%, currentColor 21.5px, transparent 22px)",
    solid,
    "radial-gradient(circle at 0 0, transparent 15.5px, currentColor 16px)",
    "radial-gradient(circle at 0 100%, transparent 15.5px, currentColor 16px)",
    solid,
  ].join(", ")
  const size = "22px 44px, calc(100% - 36px) 44px, 16px 16px, 16px 16px, 100% 100%"
  const position = "14px var(--y), 36px var(--y), 100% calc(var(--y) - 16px), 100% calc(var(--y) + 44px), 0 0"
  return {
    maskImage: image,
    maskSize: size,
    maskPosition: position,
    maskRepeat: "no-repeat",
    maskComposite: "exclude",
  }
})()

/** A tall bar at the side of the window. The open page is a notch in it, in the colour of the ground, that slides to the next. */
export function SideNav({
  items,
  value,
  open,
  onOpenChange,
  label = "Main",
  brand,
  picture,
  name,
  detail,
  extra,
  actions,
  className,
}: SideNavProps) {
  const index = items.findIndex((item) => item.id === value)
  // no open page: the notch waits above the bar
  const place = { "--y": index < 0 ? "-80px" : `calc(var(--at) + ${index * 44}px)` } as CSSProperties
  return (
    <aside
      data-slot="side-nav"
      className={cn(
        "w-[var(--w)] overflow-x-hidden overflow-y-auto rounded-[var(--sf-side-nav-radius,28px)] [scrollbar-width:none] transition-[width] print:hidden",
        MOVE,
        SIZE,
        className
      )}
    >
      <div className="relative isolate flex min-h-full flex-col" style={place}>
        <div
          aria-hidden="true"
          style={CUT}
          className={cn(
            "absolute inset-0 -z-10 bg-[var(--sf-side-nav-bg,var(--sf-inverse,var(--sf-fg)))] transition-[mask-position]",
            MOVE
          )}
        >
          <div className="h-[200px] bg-[var(--sf-side-nav-head,transparent)] opacity-[var(--shown)] transition-opacity duration-[var(--sf-duration-slow)]" />
        </div>
        {/* the round mark in the notch, while the bar is narrow */}
        <span
          aria-hidden="true"
          className={cn(
            "bg-fill absolute start-[18px] top-0 -z-10 size-9 translate-y-[calc(var(--y)+4px)] rounded-full transition-[translate,opacity,scale]",
            "in-data-[side-nav=open]:scale-50 in-data-[side-nav=open]:opacity-0",
            MOVE
          )}
        />

        <div className={cn("relative h-[var(--at)] shrink-0 transition-[height]", MOVE, ON_BAR)}>
          <div className="absolute start-4 top-4 grid size-10 place-items-center transition-opacity duration-[var(--sf-duration-base)] in-data-[side-nav=open]:invisible in-data-[side-nav=open]:opacity-0">
            {brand}
          </div>
          <div
            className={cn(
              "absolute start-[18px] top-[62px] z-10 transition-[inset-inline-start,top] in-data-[side-nav=open]:start-[calc(100%-46px)] in-data-[side-nav=open]:top-2.5",
              MOVE
            )}
          >
            <IconButton
              label={open ? "Close the menu" : "Open the menu"}
              aria-expanded={open}
              variant="ghost"
              shape="pill"
              onClick={() => onOpenChange(!open)}
            >
              <Menu aria-hidden />
            </IconButton>
          </div>
          <div className="invisible absolute start-0 top-0 flex w-[var(--sf-side-nav-w-open,248px)] flex-col items-center px-4 pt-6 text-center text-[color:var(--sf-fg)] opacity-0 transition-opacity duration-[var(--sf-duration-slow)] in-data-[side-nav=open]:visible in-data-[side-nav=open]:opacity-100">
            {picture ? (
              <span className="grid rounded-full bg-[conic-gradient(var(--sf-side-nav-icon,var(--sf-accent))_0_38%,color-mix(in_oklab,var(--sf-fg)_18%,transparent)_38%)] p-[2px]">
                <span className="grid rounded-full bg-[var(--sf-side-nav-bg,var(--sf-inverse,var(--sf-bg)))] p-1.5">{picture}</span>
              </span>
            ) : null}
            <span className="mt-3 w-full truncate text-lg leading-tight font-medium">{name}</span>
            <span className="mt-1 w-full truncate text-xs opacity-80">{detail}</span>
          </div>
        </div>

        <nav aria-label={label}>
          <ul>
            {items.map(({ id, label: text, href, icon, render }) => {
              const here = id === value
              return (
                <li key={id}>
                  <Button
                    variant="unstyled"
                    title={text}
                    aria-current={here ? "page" : undefined}
                    render={render ?? <a href={href} />}
                    className="group/entry flex h-11 w-full items-center outline-none"
                  >
                    <span
                      className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-full ms-[18px] me-[18px] transition-colors duration-[var(--sf-duration-slow)] [&_svg]:size-[18px]",
                        "group-focus-visible/entry:ring-2",
                        here
                          ? "text-on-fill group-focus-visible/entry:ring-ring in-data-[side-nav=open]:text-accent-text"
                          : "text-[color:var(--sf-side-nav-fg,var(--sf-on-inverse,var(--sf-bg)))] group-hover/entry:bg-[color-mix(in_oklab,var(--sf-side-nav-fg,var(--sf-on-inverse,var(--sf-bg)))_14%,transparent)] group-focus-visible/entry:ring-[var(--sf-side-nav-fg,var(--sf-on-inverse,var(--sf-bg)))] in-data-[side-nav=open]:text-[color:var(--sf-side-nav-icon,var(--sf-side-nav-fg,var(--sf-on-inverse,var(--sf-bg))))]"
                      )}
                    >
                      {icon}
                    </span>
                    <span
                      className={cn(
                        "truncate text-sm opacity-[var(--shown)] transition-[opacity,color] duration-[var(--sf-duration-slow)]",
                        here ? "text-fg font-medium" : "text-[color:var(--sf-side-nav-fg,var(--sf-on-inverse,var(--sf-bg)))]"
                      )}
                    >
                      {text}
                    </span>
                  </Button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className={cn("mt-auto flex flex-col pt-4", ON_BAR)}>
          {extra ? (
            <div className="hidden px-7 pb-4 text-[color:var(--sf-fg)] in-data-[side-nav=open]:[@media(min-height:740px)]:block">
              {extra}
            </div>
          ) : null}
          <div className="flex flex-col items-center gap-1 pb-4 in-data-[side-nav=open]:flex-row in-data-[side-nav=open]:px-6">{actions}</div>
        </div>
      </div>
    </aside>
  )
}

"use client"

import { useLayoutEffect, useRef, useState, type ReactNode } from "react"

export interface GlassBarProps {
  /** One row (or column) of controls: `Tabs` or `ToggleGroup`, `variant="pill"`, or `IconButton`s with `variant="segment"`. */
  children: ReactNode
  /** `quiet` (default) for a bar on a card, `raised` for a bar that lies on the page itself. */
  variant?: "quiet" | "raised"
  /** For layout only. */
  className?: string
}

/** The fill of the bar inside is taken away, so that there is one pane and not two. */
const PANE =
  "relative isolate w-fit max-w-full [--sf-segment-track:transparent] [--sf-radius-pill:var(--sf-glass-bar-tab-radius,999px)] rounded-[var(--sf-glass-bar-radius,999px)] " +
  "border [border-color:var(--sf-glass-bar-border,transparent)] " +
  "[-webkit-backdrop-filter:var(--sf-glass-bar-backdrop,none)] [backdrop-filter:var(--sf-glass-bar-backdrop,none)]"

const VARIANT = {
  quiet: "bg-[var(--sf-glass-bar-bg,var(--sf-surface-2))] [box-shadow:var(--sf-glass-bar-shadow,none)]",
  raised:
    "[--sf-control-h-sm:var(--sf-glass-bar-raised-tab-h,2rem)] bg-[var(--sf-glass-bar-raised-bg,var(--sf-glass-bar-bg,var(--sf-surface-2)))] " +
    "[box-shadow:var(--sf-glass-bar-raised-shadow,var(--sf-glass-bar-shadow,none))]",
} as const

/** The chosen tab, link or segment, as the kit marks it. */
const CHOSEN = "[data-active], [data-pressed], [aria-current='page']"

/** The key that lies under the chosen one and slides to the next. It takes the kit's own look of a chosen tab. */
const KEY =
  "pointer-events-none absolute left-0 top-0 -z-10 rounded-pill " +
  "[background:var(--sf-selected-bg,var(--sf-segment-active-bg,var(--sf-surface)))] shadow-[var(--sf-selected-shadow,var(--sf-shadow-1))]"
const SLIDE =
  "transition-[transform,width,height] duration-[var(--sf-duration-slow)] ease-[var(--sf-ease)] motion-reduce:transition-none"

/** While the key is there, the chosen tab has no fill of its own, and its words change colour as slowly as the key moves. */
const UNDER_KEY = "[--sf-selected-bg:transparent] [--sf-selected-shadow:0_0_#0000] [--sf-duration-fast:var(--sf-duration-slow)]"

interface Place {
  x: number
  y: number
  width: number
  height: number
  /** False for the first place and when only the size of the bar changed. */
  slide: boolean
}

/** A pane of glass around a row of tabs. The key under the chosen one slides when another is chosen. */
export function GlassBar({ children, variant = "quiet", className = "" }: GlassBarProps) {
  const pane = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLDivElement>(null)
  const [place, setPlace] = useState<Place | null>(null)

  useLayoutEffect(() => {
    const paneEl = pane.current
    const rowEl = row.current
    if (!paneEl || !rowEl) return
    let last: Element | null = null
    const measure = () => {
      const chosen = rowEl.querySelector(CHOSEN)
      if (!chosen) {
        last = null
        setPlace(null)
        return
      }
      const outer = paneEl.getBoundingClientRect()
      const box = chosen.getBoundingClientRect()
      const next = {
        x: box.left - outer.left - paneEl.clientLeft,
        y: box.top - outer.top - paneEl.clientTop,
        width: box.width,
        height: box.height,
      }
      const slide = last !== null && last !== chosen
      last = chosen
      setPlace((now) =>
        now && now.x === next.x && now.y === next.y && now.width === next.width && now.height === next.height
          ? now
          : { ...next, slide }
      )
    }
    measure()
    const marks = new MutationObserver(measure)
    marks.observe(rowEl, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["data-active", "data-pressed", "aria-current"],
    })
    const size = new ResizeObserver(measure)
    size.observe(rowEl)
    return () => {
      marks.disconnect()
      size.disconnect()
    }
  }, [])

  return (
    <div ref={pane} className={`${PANE} ${VARIANT[variant]} ${className}`}>
      {place ? (
        <span
          aria-hidden="true"
          data-glass-bar-key=""
          className={`${KEY} ${place.slide ? SLIDE : ""}`}
          style={{ width: place.width, height: place.height, transform: `translate(${place.x}px, ${place.y}px)` }}
        />
      ) : null}
      <div ref={row} className={place ? UNDER_KEY : undefined}>
        {children}
      </div>
    </div>
  )
}

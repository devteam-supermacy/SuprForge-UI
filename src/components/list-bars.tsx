"use client"

import { Badge, cn } from "@solonomous/solonomous-supr-ui"
import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react"

export type ListBarsView = "list" | "bars"
export interface ListBarsItem {
  id: string
  name: string
  /** A small icon, 16 px. It is what stays in sight while a row turns into a bar. */
  icon: ReactNode
  value: number
}
export interface ListBarsProps {
  /** The bars stand in this order; the rows are sorted, the largest first. */
  items: ListBarsItem[]
  /** `list` for rows with their share, `bars` for a chart. A change between the two is animated. */
  view: ListBarsView
  /** The name for a screen reader. */
  label: string
  formatValue?: (value: number) => string
  /** The height in px of both views. Default 218. */
  height?: number
  /** For layout only. */
  className?: string
}

const GAP = 6
/** The circle a row shrinks to, and the lowest bar. */
const DOT = 28
/** Room over the bars for the figure, and under them for the name. */
const ABOVE = 20
const BELOW = 24
const ROW_MAX = 56

interface Box {
  left: number
  top: number
  width: number
  height: number
}
interface Step {
  box: Box
  icon: { left: number; top: number }
}

/** The theme's slow step, in ms; it may be written in s or in ms. */
function slowStep(el: Element) {
  const value = getComputedStyle(el).getPropertyValue("--sf-duration-slow").trim()
  const n = parseFloat(value)
  return Number.isFinite(n) ? (value.endsWith("ms") ? n : n * 1000) : 320
}

/** Figures as rows or as bars. A row draws in to a circle around its icon, moves to its place and grows into the bar. */
export function ListBars({
  items,
  view,
  label,
  formatValue = String,
  height = 218,
  className,
}: ListBarsProps) {
  const root = useRef<HTMLUListElement>(null)
  const before = useRef(view)
  const n = items.length
  const total = items.reduce((sum, item) => sum + item.value, 0)
  const most = Math.max(0, ...items.map((item) => item.value))
  const ranked = [...items].sort((a, b) => b.value - a.value)
  const rowHeight = Math.min(ROW_MAX, (height - GAP * (n - 1)) / n)
  const barHeight = (value: number) => Math.max(DOT, most > 0 ? (value / most) * (height - ABOVE - BELOW) : 0)
  const inset = (rowHeight - DOT) / 2

  const place = (item: ListBarsItem, at: number, of: ListBarsView): CSSProperties => {
    if (of === "list") return { left: 0, width: "100%", top: ranked.indexOf(item) * (rowHeight + GAP), height: rowHeight }
    const tall = barHeight(item.value)
    return {
      left: `calc((100% + ${GAP}px) * ${at / n})`,
      width: `calc((100% + ${GAP}px) / ${n} - ${GAP}px)`,
      top: height - BELOW - tall,
      height: tall,
    }
  }

  // looks after every render, but only a change of the view is animated, not new figures
  useLayoutEffect(() => {
    const list = root.current
    const from = before.current
    before.current = view
    if (!list || from === view || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const full = list.clientWidth
    const step = (item: ListBarsItem, at: number, of: ListBarsView): Step => {
      if (of === "list")
        return {
          box: { left: 0, width: full, top: ranked.indexOf(item) * (rowHeight + GAP), height: rowHeight },
          icon: { left: inset, top: inset },
        }
      const width = (full + GAP) / n - GAP
      const tall = barHeight(item.value)
      return {
        box: { left: at * (width + GAP), width, top: height - BELOW - tall, height: tall },
        icon: { left: (width - DOT) / 2, top: 0 },
      }
    }
    const slow = slowStep(list)
    items.forEach((item, at) => {
      const el = list.children[at] as HTMLElement | undefined
      const icon = el?.querySelector<HTMLElement>("[data-list-bars-icon]")
      if (!el || !icon) return
      let start = step(item, at, from)
      const running = [...el.getAnimations(), ...icon.getAnimations()].filter((a) => a.id === "list-bars")
      if (running.length > 0) {
        // turned round half way: go on from where it is now
        const box = getComputedStyle(el)
        const mark = getComputedStyle(icon)
        start = {
          box: { left: parseFloat(box.left), top: parseFloat(box.top), width: parseFloat(box.width), height: parseFloat(box.height) },
          icon: { left: parseFloat(mark.left), top: parseFloat(mark.top) },
        }
        running.forEach((a) => a.cancel())
      }
      const end = step(item, at, view)
      // the circle at each end lies where the icon is in the row or in the bar
      const dot = ({ box, icon: i }: Step) => ({ left: box.left + i.left, top: box.top + i.top })
      const [a, b] = [dot(start), dot(end)]
      const px = (values: object) => Object.fromEntries(Object.entries(values).map(([k, v]) => [k, `${v}px`]))
      const timing = { id: "list-bars", duration: slow * 3, delay: at * 45, fill: "backwards" } as const
      // across and down run at a different pace, so that the circles swing over in a curve
      el.animate(
        [
          { offset: 0, ...px({ left: start.box.left, width: start.box.width }), easing: "cubic-bezier(0.5, 0, 0.2, 1)" },
          { offset: 0.32, ...px({ left: a.left, width: DOT }), easing: "cubic-bezier(0.7, 0, 0.3, 1)" },
          { offset: 0.66, ...px({ left: b.left, width: DOT }), easing: "cubic-bezier(0.2, 0.9, 0.2, 1)" },
          { offset: 1, ...px({ left: end.box.left, width: end.box.width }) },
        ],
        timing
      )
      el.animate(
        [
          { offset: 0, ...px({ top: start.box.top, height: start.box.height }), easing: "cubic-bezier(0.5, 0, 0.2, 1)" },
          { offset: 0.32, ...px({ top: a.top, height: DOT }), easing: "cubic-bezier(0.1, 0.6, 0.4, 1)" },
          { offset: 0.66, ...px({ top: b.top, height: DOT }), easing: "cubic-bezier(0.2, 0.9, 0.2, 1)" },
          { offset: 1, ...px({ top: end.box.top, height: end.box.height }) },
        ],
        timing
      )
      icon.animate(
        [
          { offset: 0, ...px(start.icon), easing: "cubic-bezier(0.5, 0, 0.2, 1)" },
          { offset: 0.32, left: "0px", top: "0px" },
          { offset: 0.66, left: "0px", top: "0px", easing: "cubic-bezier(0.2, 0.9, 0.2, 1)" },
          { offset: 1, ...px(end.icon) },
        ],
        timing
      )
    })
  })

  const bars = view === "bars"
  // words leave at once and come back when the shape has its size
  const words = (shown: boolean) =>
    cn(
      "transition-opacity motion-reduce:transition-none motion-reduce:delay-0",
      shown
        ? "opacity-100 delay-[calc(var(--sf-duration-slow)*2.3)] duration-[var(--sf-duration-base)]"
        : "opacity-0 duration-[var(--sf-duration-fast)]"
    )
  return (
    <ul ref={root} aria-label={label} data-slot="list-bars" data-view={view} className={cn("relative", className)} style={{ height }}>
      {items.map((item, at) => {
        const lead = bars && item === ranked[0] && item.value > 0
        const figure = formatValue(item.value)
        return (
          <li
            key={item.id}
            style={place(item, at, view)}
            className={cn(
              "absolute rounded-control transition-colors duration-[var(--sf-duration-slow)] motion-reduce:transition-none",
              !bars && "[background:var(--sf-list-bars-row,var(--sf-surface-2))]",
              bars && !lead && "[background:var(--sf-list-bars-bar,var(--sf-surface-3))]",
              lead && "[background:var(--sf-list-bars-lead,var(--sf-cta-bg))]"
            )}
          >
            <span
              aria-hidden={bars}
              className={cn("absolute inset-0 flex items-center gap-2 overflow-hidden pe-2.5 ps-12 text-sm whitespace-nowrap", words(!bars))}
            >
              <span className="text-fg-muted min-w-0 flex-1 truncate">{item.name}</span>
              <span className="text-fg font-medium tabular-nums">{figure}</span>
              <Badge className="min-w-11 justify-center tabular-nums">{total > 0 ? Math.round((item.value / total) * 100) : 0}%</Badge>
            </span>
            <span
              data-list-bars-icon=""
              aria-hidden="true"
              style={bars ? { left: `calc(50% - ${DOT / 2}px)`, top: 0 } : { left: inset, top: inset }}
              className={cn(
                "absolute grid size-7 place-items-center",
                lead ? "text-[color:var(--sf-list-bars-on-lead,var(--sf-cta-fg))]" : "text-fg"
              )}
            >
              {item.icon}
            </span>
            <span aria-hidden={!bars} className={cn("pointer-events-none", words(bars))}>
              <span className="text-fg-muted absolute inset-x-0 top-full truncate pt-1.5 text-center text-xs">{item.name}</span>
              <span className="text-fg absolute inset-x-0 bottom-full pb-0.5 text-center text-xs font-medium tabular-nums">{figure}</span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}

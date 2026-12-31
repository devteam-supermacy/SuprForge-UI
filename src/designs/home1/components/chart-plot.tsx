"use client"
import {
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react"

import { cn } from "@solonomous/solonomous-supr-ui"

/** What every chart drawn on a `ChartPlot` takes. */
export interface ChartPlotBaseProps {
  /** One per value; read out by the pointer and the keyboard. */
  labels: string[]
  /** Accessible name. It should say what the chart shows. */
  label: string
  /** The value axis: its lines from low to high. The first and last are the edges of the plot. */
  scale: number[]
  /** Names under the plot: `at` is the index of the value a name starts at. */
  ticks?: { at: number; label: string }[]
  /** Height of the plot, without the names under it. */
  height?: number
  /** Shows the value axis. Default true. */
  axis?: boolean
  /** A small note over the plot, for example a glass `Card`; `from` and `to` are the values it lies over. */
  note?: { from: number; to: number; place?: "top" | "bottom"; content: ReactNode }
  formatValue?: (value: number) => string
  className?: string
}

export interface PlotGeometry {
  /** Middle of a value, 0 to 1000. */
  x: (index: number) => number
  /** Height of a value, in px from the top. */
  y: (value: number) => number
  /** Width of one value, 0 to 1000. */
  band: number
}

export interface ChartPlotProps extends ChartPlotBaseProps {
  /** What the pointer and the keyboard read at a value. */
  read: (index: number) => { name: string; value: string }[]
  /** The marks as SVG, on a plane 1000 wide and `height` high that is stretched to the width. */
  marks: (geometry: PlotGeometry) => ReactNode
  /** Marks that must keep their shape (dots, handles), laid over the plot as HTML. */
  overlay?: (geometry: PlotGeometry) => ReactNode
}

const W = 1000
const numbers = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
})
export const compactNumber = (v: number) => numbers.format(v)
export const share = (x: number) => `${(x / W) * 100}%`

/** The frame of a small chart: value axis, names under the plot, read-out by pointer and keyboard, and a note. */
export function ChartPlot({
  labels,
  label,
  scale,
  ticks = [],
  height = 140,
  axis = true,
  note,
  formatValue = compactNumber,
  className,
  read,
  marks,
  overlay,
}: ChartPlotProps) {
  const [index, setIndex] = useState(0)
  const [shown, setShown] = useState(false)
  const n = labels.length
  if (n === 0) return null

  const low = scale[0] ?? 0
  const high = scale.at(-1) ?? 1
  const geometry: PlotGeometry = {
    band: W / n,
    x: (i) => ((i + 0.5) * W) / n,
    y: (v) => height - ((v - low) / (high - low || 1)) * height,
  }
  const at = Math.min(index, n - 1)
  const values = read(at)
  const show = (i: number) => {
    setIndex(Math.max(0, Math.min(n - 1, i)))
    setShown(true)
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    if (box.width > 0)
      show(Math.floor(((e.clientX - box.left) / box.width) * n))
  }
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") show(at + 1)
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") show(at - 1)
    else if (e.key === "Home") show(0)
    else if (e.key === "End") show(n - 1)
    else if (e.key === "Escape" && shown) setShown(false)
    else return
    e.preventDefault()
  }

  return (
    <figure data-slot="chart-plot" className={cn("m-0 flex", className)}>
      {axis ? (
        <div
          aria-hidden="true"
          className="text-fg-subtle relative w-10 shrink-0 text-xs tabular-nums"
        >
          {scale.map((t) => (
            <span
              key={t}
              className="absolute start-0 -translate-y-1/2 leading-none"
              style={{ top: geometry.y(t) }}
            >
              {formatValue(t)}
            </span>
          ))}
        </div>
      ) : null}
      <div className="min-w-0 flex-1">
        <div className="relative" style={{ height }}>
          <svg
            viewBox={`0 0 ${W} ${height}`}
            width="100%"
            height={height}
            preserveAspectRatio="none"
            aria-hidden="true"
            className="block overflow-visible"
          >
            {marks(geometry)}
            {shown ? (
              <line
                x1={geometry.x(at)}
                x2={geometry.x(at)}
                y1={0}
                y2={height}
                stroke="var(--sf-border-strong)"
                vectorEffect="non-scaling-stroke"
              />
            ) : null}
          </svg>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {overlay?.(geometry)}
          </div>
          <div
            role="slider"
            tabIndex={0}
            aria-label={label}
            aria-orientation="horizontal"
            aria-valuemin={1}
            aria-valuemax={n}
            aria-valuenow={at + 1}
            aria-valuetext={`${labels[at]}: ${values.map((v) => `${v.name} ${v.value}`).join(", ")}`}
            onPointerMove={onPointerMove}
            onPointerLeave={() => setShown(false)}
            onFocus={() => setShown(true)}
            onBlur={() => setShown(false)}
            onKeyDown={onKeyDown}
            className="rounded-control focus-visible:ring-ring absolute inset-0 cursor-crosshair outline-none focus-visible:ring-2"
          />
          {note ? (
            <div
              className={cn(
                "absolute start-(--note-start) w-max max-w-54 min-w-(--note-min)",
                note.place === "top" ? "bottom-(--note-bottom)" : "bottom-0"
              )}
              style={
                {
                  "--note-start": `min(${share(note.from * geometry.band)}, 100% - 13.5rem)`,
                  "--note-min": `max(10.5rem, ${share((note.to - note.from + 1) * geometry.band)})`,
                  "--note-bottom": `${height * 0.62}px`,
                } as CSSProperties
              }
            >
              {note.content}
            </div>
          ) : null}
          {shown ? (
            <div
              aria-hidden="true"
              className="rounded-control border-border bg-overlay text-fg shadow-2 pointer-events-none absolute top-0 z-10 border px-3 py-2 text-xs whitespace-nowrap"
              style={{
                left: share(geometry.x(at)),
                transform:
                  at > n / 2
                    ? "translateX(calc(-100% - 10px))"
                    : "translateX(10px)",
              }}
            >
              <p className="font-medium">{labels[at]}</p>
              {values.map((v) => (
                <p key={v.name} className="mt-1 flex justify-between gap-4">
                  <span className="text-fg-muted">{v.name}</span>
                  <span className="tabular-nums">{v.value}</span>
                </p>
              ))}
            </div>
          ) : null}
        </div>
        {ticks.length > 0 ? (
          <div aria-hidden="true" className="text-fg-subtle relative mt-5 h-4 text-xs leading-none">
            {ticks.map((t) => (
              <span
                key={`${t.at}-${t.label}`}
                className={cn(
                  "absolute",
                  t.at >= n - 1 && "-translate-x-full"
                )}
                style={{ left: share(t.at >= n - 1 ? W : t.at * geometry.band) }}
              >
                {t.label}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </figure>
  )
}

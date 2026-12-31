"use client"
import {
  toneColor,
  toneInk,
  type ChartTone,
} from "@solonomous/solonomous-supr-ui/components/charts"

import {
  ChartPlot,
  compactNumber,
  share,
  type ChartPlotBaseProps,
} from "./chart-plot"

export interface BarLineSeries {
  name: string
  data: number[]
  tone?: ChartTone
}

export interface BarLineChartProps extends ChartPlotBaseProps {
  /** Thin bars from the foot of the plot, one per label. */
  bars: BarLineSeries
  /** The line over the bars, on the same scale. */
  line: BarLineSeries
  /** A stretch of bars to stand out, first and last index, with a rail under it. */
  highlight?: { from: number; to: number }
  /** Tone of the bars in `highlight`. Default 6. */
  highlightTone?: ChartTone
}

/** Many thin bars with a line over them on one scale, and a stretch that stands out. */
export function BarLineChart({
  bars,
  line,
  highlight,
  highlightTone = 6,
  formatValue = compactNumber,
  ...plot
}: BarLineChartProps) {
  const lit = (i: number) =>
    highlight !== undefined && i >= highlight.from && i <= highlight.to
  const value = (s: BarLineSeries, i: number) => {
    const v = s.data[i]
    return { name: s.name, value: v === undefined ? "no value" : formatValue(v) }
  }
  const foot = plot.scale[0] ?? 0
  return (
    <ChartPlot
      {...plot}
      formatValue={formatValue}
      read={(i) => [value(bars, i), value(line, i)]}
      marks={({ x, y, band }) => (
        <>
          {bars.data.map((v, i) => (
            <rect
              key={i}
              x={x(i) - band * 0.21}
              width={band * 0.42}
              y={y(v)}
              height={Math.max(0, y(foot) - y(v))}
              fill={toneColor(lit(i) ? highlightTone : (bars.tone ?? 5))}
            />
          ))}
          <path
            d={line.data
              .map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`)
              .join(" ")}
            fill="none"
            stroke={toneInk(line.tone ?? 1)}
            strokeWidth="1.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </>
      )}
      overlay={({ band }) =>
        highlight ? (
          <span
            className="rounded-pill bg-fg absolute top-full mt-2 flex h-2 items-center justify-between px-0.5"
            style={{
              left: share(highlight.from * band),
              width: share((highlight.to - highlight.from + 1) * band),
            }}
          >
            <span className="bg-bg size-1 rounded-full" />
            <span className="bg-bg size-1 rounded-full" />
          </span>
        ) : null
      }
    />
  )
}

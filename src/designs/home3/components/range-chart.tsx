"use client"
import { toneColor, type ChartTone } from "@solonomous/solonomous-supr-ui/components/charts"
import { useId } from "react"

import {
  ChartPlot,
  compactNumber,
  share,
  type ChartPlotBaseProps,
} from "./chart-plot"

export interface RangeSeries {
  name: string
  data: number[]
  tone?: ChartTone
}

export interface RangeChartProps extends ChartPlotBaseProps {
  /** The upper value of each step. */
  high: RangeSeries
  /** The lower value of each step. */
  low: RangeSeries
  /** `band`: two dotted lines with a hatched band between them. `stems`: a strong piece from low to high on a pale stem. */
  variant?: "band" | "stems"
}

/** The room between two values over many steps, as a hatched band or as stems. */
export function RangeChart({
  high,
  low,
  variant = "band",
  formatValue = compactNumber,
  ...plot
}: RangeChartProps) {
  const hatch = useId()
  const strong = toneColor(high.tone ?? 1)
  const pale = toneColor(low.tone ?? 5)
  const foot = plot.scale[0] ?? 0
  const text = (v: number | undefined) =>
    v === undefined ? "no value" : formatValue(v)
  return (
    <ChartPlot
      {...plot}
      formatValue={formatValue}
      read={(i) => [
        { name: high.name, value: text(high.data[i]) },
        { name: low.name, value: text(low.data[i]) },
      ]}
      marks={({ x, y, band }) => {
        const top = high.data.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`)
        const bottom = low.data.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`)
        if (variant === "band")
          return (
            <>
              <defs>
                <pattern
                  id={hatch}
                  patternUnits="userSpaceOnUse"
                  width="14"
                  height="7"
                >
                  <path
                    d="M0,0 L14,7"
                    stroke={pale}
                    strokeWidth="1.25"
                    vectorEffect="non-scaling-stroke"
                  />
                </pattern>
              </defs>
              <polygon
                points={[...top, ...bottom.reverse()].join(" ")}
                fill={`url(#${hatch})`}
              />
            </>
          )
        return high.data.map((v, i) => {
          const from = low.data[i] ?? v
          // the stems end at different heights, so that they read as stems and not as a block
          const end = y(foot) - ((i * 7) % 5) * 5
          return (
            <g key={i}>
              <rect x={x(i) - band * 0.12} width={band * 0.24} y={y(from)} height={Math.max(0, end - y(from))} fill={pale} />
              <rect x={x(i) - band * 0.15} width={band * 0.3} y={y(v)} height={Math.max(2, y(from) - y(v))} fill={strong} />
            </g>
          )
        })
      }}
      overlay={({ x, y }) =>
        variant === "band"
          ? [
              { s: high, color: strong },
              { s: low, color: toneColor(3) },
            ].flatMap(({ s, color }) =>
              s.data.map((v, i) => (
                <span
                  key={`${s.name}-${i}`}
                  className="absolute size-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{ left: share(x(i)), top: y(v), background: color }}
                />
              ))
            )
          : null
      }
    />
  )
}

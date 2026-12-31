"use client"

/* The cards of the Home, Accounting and Sites pages. All use the same ones, so that they look alike. */
import {
  Badge,
  Card,
  IconButton,
  Tabs,
  toast,
} from "@solonomous/solonomous-supr-ui"
import {
  Calendar1,
  CalendarDays,
  CalendarRange,
  ChartPie,
  ChevronLeft,
  ChevronRight,
  Expand,
  Settings2,
  X,
  type LucideIcon,
} from "lucide-react"
import { useId, useRef, useState, type ReactNode } from "react"

import { BarLineChart } from "@/designs/home3/components/bar-line-chart"
import { GlassBar } from "@/designs/home3/components/glass-bar"
import { NotchCard, type NotchCardTone } from "@/designs/home3/components/notch-card"
import type { Period } from "@/designs/home3/data/accounting"

export const example = () => toast("This is example data")

/** The small title of a card, beside the cut with its buttons. */
const CardHead = ({ title }: { title: string }) => (
  <h2 className="text-fg-muted truncate pt-1 text-sm leading-tight">{title}</h2>
)

export function Key({ mark, children }: { mark: string; children: ReactNode }) {
  return (
    <li className="flex items-center gap-2">
      <span aria-hidden="true" className={`size-2.5 rounded-full ${mark}`} />
      {children}
    </li>
  )
}
export const Legend = ({ className = "", children }: { className?: string; children: ReactNode }) => (
  <ul className={`flex flex-wrap gap-x-3.5 gap-y-2 text-xs ${className}`}>{children}</ul>
)

/** A small note over a chart. It is there again when another period is chosen. */
export function Note({
  figure,
  change,
  text,
  onClose,
}: {
  figure: string
  change?: string
  text: string
  onClose: () => void
}) {
  return (
    <Card material="frosted" className="px-3 py-2.5">
      <div className="flex items-center gap-2">
        <span className="text-lg leading-tight font-medium">{figure}</span>
        {change ? <Badge variant="cta">{change}</Badge> : null}
        <IconButton label="Close the note" size="xs" className="-me-2 ms-auto" onClick={onClose}>
          <X aria-hidden className="size-3" />
        </IconButton>
      </div>
      <p className="text-fg-muted text-xs">{text}</p>
    </Card>
  )
}

/** Shows the note of a chart until it is closed; the keyboard then moves on to the chart. */
export function useNote() {
  const [open, setOpen] = useState(true)
  const chart = useRef<HTMLDivElement>(null)
  return {
    open,
    chart,
    close: () => {
      setOpen(false)
      chart.current?.querySelector<HTMLElement>("[role=slider]")?.focus()
    },
  }
}

export interface CardTab<T extends string> {
  value: T
  icon: LucideIcon
}

const PERIOD_TABS: CardTab<Period>[] = [
  { value: "Week", icon: CalendarRange },
  { value: "Month", icon: CalendarDays },
  { value: "Quarter", icon: ChartPie },
  { value: "Year", icon: Calendar1 },
]

interface TabCardProps<T extends string> {
  title: string
  tabs: CardTab<T>[]
  /** The tab that is open at first. */
  start: T
  /** What the tabs choose, for a screen reader. */
  choice: string
  /** The figure in the middle and the legend at the start, for the large card. */
  wide?: boolean
  /** Shows the button that makes the card as wide as the page. Default true. */
  growable?: boolean
  /** `inverse` for the one dark card of a page. */
  tone?: NotchCardTone
  className?: string
  head: (tab: T) => { figure: string; label: string }
  legend?: ReactNode
  children: (tab: T) => ReactNode
}

/** A card: a small label with the buttons in the cut beside it, a figure, tabs, and what belongs to the chosen tab. */
export function TabCard<T extends string>({
  title,
  tabs: choices,
  start,
  choice,
  wide = false,
  growable = true,
  tone,
  className = "",
  head,
  legend,
  children,
}: TabCardProps<T>) {
  const [tab, setTab] = useState<T>(start)
  const [full, setFull] = useState(false)
  const panel = useId()
  const { figure, label } = head(tab)
  const tabs = (
    <GlassBar>
      <Tabs
        variant="pill"
        aria-label={`${title}: ${choice}`}
        panelId={panel}
        value={tab}
        onValueChange={(v) => setTab(v as T)}
        items={choices.map(({ value, icon: Icon }) => {
          return {
            value,
            label: (
              <span className="flex items-center gap-1.5">
                <Icon aria-hidden className="size-3.5 max-[440px]:hidden" />
                {value}
              </span>
            ),
          }
        })}
      />
    </GlassBar>
  )
  return (
    <NotchCard
      tone={tone}
      className={`${className} ${full ? "lg:col-span-full" : ""}`}
      header={<CardHead title={title} />}
      actions={
        <>
          <IconButton label={`Settings of ${title}`} size="lg" variant="outline" onClick={example}>
            <Settings2 aria-hidden />
          </IconButton>
          {growable ? (
            <IconButton
              label={full ? `Make ${title} smaller` : `Make ${title} larger`}
              size="lg"
              variant="outline"
              aria-pressed={full}
              onClick={() => setFull((v) => !v)}
            >
              <Expand aria-hidden />
            </IconButton>
          ) : null}
        </>
      }
    >
      {wide ? (
        <div className="mt-4 grid gap-4 sm:px-3 md:grid-cols-[1fr_auto_1fr]">
          <div className="pt-1.5">{legend}</div>
          <div className="md:pt-2 md:text-center">
            <p className="font-display text-5xl leading-none">{figure}</p>
            <p className="text-fg-muted mt-2 text-xs">{label}</p>
          </div>
          <div className="md:justify-self-end">{tabs}</div>
        </div>
      ) : (
        <div className="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-3 sm:px-3">
          <div>
            <p className="font-display text-[32px] leading-tight">{figure}</p>
            <p className="text-fg-muted text-xs">{label}</p>
          </div>
          {legend ? <div className="max-w-60 pt-1.5">{legend}</div> : null}
          <div className="w-full">{tabs}</div>
        </div>
      )}
      <div
        key={tab}
        id={panel}
        role="tabpanel"
        aria-labelledby={`${panel}-tab-${tab}`}
        className="mt-auto pt-9 sm:px-3"
      >
        {children(tab)}
      </div>
    </NotchCard>
  )
}

/** A card whose tabs are periods. */
export function PeriodCard({
  start = "Month",
  ...card
}: Omit<TabCardProps<Period>, "tabs" | "start" | "choice"> & { start?: Period }) {
  return <TabCard {...card} tabs={PERIOD_TABS} start={start} choice="period" />
}

export interface Insight {
  id: string
  start: string
  strong: string
  values: number[]
  /** The first and the last value, and when they were true. */
  from: { figure: string; when: string }
  to: { figure: string; when: string }
}

/** The lime card: one finding at a time, with its curve and the figures before and after. */
export function InsightCard({
  insights,
  name,
  formatValue,
  action,
}: {
  insights: Insight[]
  /** What the values are, for the read-out. */
  name: string
  formatValue: (value: number) => string
  /** The round button between the two figures. */
  action: ReactNode
}) {
  const [at, setAt] = useState(0)
  const insight = insights[at]!
  const move = (by: number) => setAt((i) => (i + by + insights.length) % insights.length)
  const low = insight.values[0] ?? 0
  const high = insight.values.at(-1) ?? 1
  return (
    <NotchCard
      as="section"
      label="Insight"
      tone="accent"
      header={<CardHead title="Insight" />}
      actions={
        <>
          <IconButton label="Previous insight" size="lg" variant="outline" onClick={() => move(-1)}>
            <ChevronLeft aria-hidden />
          </IconButton>
          <IconButton label="Next insight" size="lg" variant="outline" onClick={() => move(1)}>
            <ChevronRight aria-hidden />
          </IconButton>
        </>
      }
    >
      <p aria-live="polite" className="mx-auto mt-3 max-w-64 text-center text-lg leading-tight">
        {insight.start} <strong className="font-semibold">{insight.strong}</strong>
      </p>
      <BarLineChart
        key={insight.id}
        className="mt-6 px-5"
        label={`${insight.start} ${insight.strong}: ${name.toLowerCase()} from ${insight.from.figure} to ${insight.to.figure}`}
        bars={{ name, data: insight.values, tone: 3 }}
        line={{ name: "Trend", data: insight.values }}
        labels={insight.values.map((_, i) => `Day ${i + 1}`)}
        scale={[low - (high - low) * 0.58, high]}
        formatValue={formatValue}
        axis={false}
        height={136}
      />
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 px-5 pt-5">
        <div className="text-center">
          <p className="font-display text-[32px] leading-tight">{insight.from.figure}</p>
          <p className="text-fg-muted text-xs">{insight.from.when}</p>
        </div>
        {action}
        <div className="text-center">
          <p className="font-display text-[32px] leading-tight">{insight.to.figure}</p>
          <p className="text-fg-muted text-xs">{insight.to.when}</p>
        </div>
      </div>
    </NotchCard>
  )
}

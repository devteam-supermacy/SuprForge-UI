"use client"

/* The cards of the Home, Accounting and Sites pages. All use the same ones, so that they look alike. */
import {
  Avatar,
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
  Folder,
  LayoutGrid,
  Settings,
  Settings2,
  Star,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import { useId, useRef, useState, type ReactNode } from "react"

import { BarLineChart } from "@/designs/home2/components/bar-line-chart"
import { GlassBar } from "@/designs/home2/components/glass-bar"
import type { Period } from "@/designs/home2/data/accounting"
import { PEOPLE } from "@/designs/home2/data/example-data"

export const example = () => toast("This is example data")

/** The round buttons in a page's head, with the page's main button after them. */
export function PageActions({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-1">
      <IconButton label="Quick actions" size="lg" shape="pill" variant="outline" onClick={example}>
        <Zap aria-hidden className="fill-current" />
      </IconButton>
      <IconButton label="Add to favourites" size="lg" shape="pill" variant="outline" onClick={example}>
        <Star aria-hidden className="fill-current" />
      </IconButton>
      <IconButton label="Page settings" size="lg" shape="pill" variant="outline" onClick={example}>
        <Settings aria-hidden />
      </IconButton>
      {children}
    </div>
  )
}

/** Three faces, inside the main button. */
export const Team = () => (
  <span className="flex -space-x-1.5">
    {PEOPLE.slice(1, 4).map((p) => (
      <Avatar key={p.id} name={p.name} size="md" tone="neutral" decorative />
    ))}
  </span>
)

function CardHead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <h2 className="text-fg-muted text-[10px] leading-none uppercase">{title}</h2>
      <div className="flex gap-1">{children}</div>
    </div>
  )
}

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
        <IconButton label="Close the note" size="xs" shape="pill" className="-me-2 ms-auto" onClick={onClose}>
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
  className?: string
  head: (tab: T) => { figure: string; label: string }
  legend?: ReactNode
  children: (tab: T) => ReactNode
}

/** A flat card: a small label, a figure, tabs, and what belongs to the chosen tab. */
export function TabCard<T extends string>({
  title,
  tabs: choices,
  start,
  choice,
  wide = false,
  growable = true,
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
    <Card
      variant="surface"
      className={`flex min-w-0 flex-col px-5 pt-4 pb-6 ${className} ${full ? "lg:col-span-full" : ""}`}
    >
      <CardHead title={title}>
        <IconButton label={`Settings of ${title}`} size="sm" shape="pill" onClick={example}>
          <Settings2 aria-hidden />
        </IconButton>
        {growable ? (
          <IconButton
            label={full ? `Make ${title} smaller` : `Make ${title} larger`}
            size="sm"
            shape="pill"
            aria-pressed={full}
            onClick={() => setFull((v) => !v)}
          >
            <Expand aria-hidden />
          </IconButton>
        ) : null}
      </CardHead>
      {wide ? (
        <div className="mt-8 grid gap-4 sm:px-3 md:grid-cols-[1fr_auto_1fr]">
          <div className="pt-1.5">{legend}</div>
          <div className="md:pt-2 md:text-center">
            <p className="font-display text-5xl leading-none">{figure}</p>
            <p className="text-fg-muted mt-2 text-xs">{label}</p>
          </div>
          <div className="md:justify-self-end">{tabs}</div>
        </div>
      ) : (
        <div className="mt-5 flex flex-wrap justify-between gap-x-4 gap-y-3 sm:px-3">
          <div>
            <p className="font-display text-[24px] leading-tight font-medium">{figure}</p>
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
    </Card>
  )
}

/** A card whose tabs are periods. */
export function PeriodCard({
  start = "Month",
  ...card
}: Omit<TabCardProps<Period>, "tabs" | "start" | "choice"> & { start?: Period }) {
  return <TabCard {...card} tabs={PERIOD_TABS} start={start} choice="period" />
}

/** A pane of glass over a coloured ground; the skin sets both (`sf-glass-…`). */
const GLASS_GROUND =
  "relative isolate flex min-w-0 rounded-[var(--sf-glass-radius,var(--sf-radius-card))] [background:var(--sf-glass-ground,linear-gradient(to_bottom_right,var(--sf-surface),var(--sf-accent-soft)))]"
const GLASS_PANE =
  "[--sf-fg-muted:color-mix(in_oklab,var(--sf-fg)_72%,transparent)] rounded-[inherit] bg-[var(--sf-glass-bg,transparent)] [box-shadow:var(--sf-glass-shadow,none)] [backdrop-filter:var(--sf-glass-backdrop,none)]"

export interface Insight {
  id: string
  start: string
  strong: string
  values: number[]
  /** The first and the last value, and when they were true. */
  from: { figure: string; when: string }
  to: { figure: string; when: string }
}

/** The green glass card: one finding at a time, with its curve and the figures before and after. */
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
    <div className={GLASS_GROUND}>
      <section
        aria-label="Insight"
        className={`flex min-w-0 flex-1 flex-col px-5 pt-4 pb-6 ${GLASS_PANE}`}
      >
        <CardHead title="Insight">
          <IconButton label="Previous insight" size="sm" shape="pill" onClick={() => move(-1)}>
            <ChevronLeft aria-hidden />
          </IconButton>
          <IconButton label="Next insight" size="sm" shape="pill" onClick={() => move(1)}>
            <ChevronRight aria-hidden />
          </IconButton>
        </CardHead>
        <p aria-live="polite" className="mx-auto mt-7 max-w-64 text-center text-[17px] leading-tight">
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
            <p className="font-display text-[27px] leading-tight font-medium">{insight.from.figure}</p>
            <p className="text-fg-muted text-xs">{insight.from.when}</p>
          </div>
          {action}
          <div className="text-center">
            <p className="font-display text-[27px] leading-tight font-medium">{insight.to.figure}</p>
            <p className="text-fg-muted text-xs">{insight.to.when}</p>
          </div>
        </div>
      </section>
    </div>
  )
}

/** Where the page stands: the workspace, then the page. */
export function Trail({ page }: { page: string }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="text-fg-subtle flex items-center gap-2.5 text-xs">
        <li>
          <Link href="/projects" className="hover:text-fg focus-visible:ring-ring rounded-control flex items-center gap-1.5 outline-none focus-visible:ring-2">
            <Folder aria-hidden className="size-3.5 fill-current" />
            Workspaces
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="flex items-center gap-1.5">
          <LayoutGrid aria-hidden className="size-3.5 fill-current" />
          {page}
        </li>
      </ol>
    </nav>
  )
}

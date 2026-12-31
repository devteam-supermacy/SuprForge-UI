"use client"
import {
  ActivityFeed,
  Badge,
  Button,
  IconButton,
  PageHeader,
} from "@solonomous/solonomous-supr-ui"
import { BarChart } from "@solonomous/solonomous-supr-ui/components/charts"
import {
  ArrowRight,
  CalendarDays,
  ChevronsDown,
  ChevronsUp,
  Equal,
  History,
  Layers,
  List,
} from "lucide-react"
import Link from "next/link"

import { BarLineChart } from "@/designs/home2/components/bar-line-chart"
import { RangeChart } from "@/designs/home2/components/range-chart"
import type { Period } from "@/designs/home2/data/accounting"
import { NOW } from "@/designs/home2/data/example-data"
import {
  ACTIVITY_BY_DAY,
  BEHIND_PLAN,
  BY_PROJECT,
  DONE_NOW,
  HOME_INSIGHTS,
  KEY_FIGURES,
  OPEN_NOW,
  OPEN_PROJECTS,
  OPEN_TICKETS,
  PROGRESS,
  PROGRESS_SCALE,
  TICKET_SCALE,
  type ActivityTab,
  type PriorityTab,
} from "@/designs/home2/data/home"

import {
  InsightCard,
  Key,
  Legend,
  Note,
  PageActions,
  PeriodCard,
  TabCard,
  Team,
  Trail,
  useNote,
  type CardTab,
} from "./dash-cards"

const percent = (v: number) => `${Math.round(v)}%`

function TicketsChart({ period }: { period: Period }) {
  const note = useNote()
  const data = OPEN_TICKETS[period]
  return (
    <div ref={note.chart}>
      <BarLineChart
        label="Open tickets as bars and those in progress as a line"
        bars={{ name: "Open", data: data.open }}
        line={{ name: "In progress", data: data.doing }}
        labels={data.labels}
        ticks={data.ticks}
        scale={TICKET_SCALE}
        highlight={data.highlight}
        formatValue={(v) => String(Math.round(v))}
        height={140}
        note={note.open ? { ...data.highlight, content: <Note {...data.note} onClose={note.close} /> } : undefined}
      />
    </div>
  )
}

function ProgressChart({ period }: { period: Period }) {
  const note = useNote()
  const data = PROGRESS[period]
  return (
    <div ref={note.chart}>
      <RangeChart
        label="Planned and done, in percent"
        high={{ name: "Planned", data: data.plan }}
        low={{ name: "Done", data: data.done }}
        labels={data.labels}
        scale={PROGRESS_SCALE}
        formatValue={percent}
        height={176}
        note={
          note.open
            ? { from: 20, to: 35, content: <Note figure={`${BEHIND_PLAN}%`} text="behind the plan today" onClose={note.close} /> }
            : undefined
        }
      />
    </div>
  )
}

const PRIORITY_TABS: CardTab<PriorityTab>[] = [
  { value: "All", icon: Layers },
  { value: "High", icon: ChevronsUp },
  { value: "Medium", icon: Equal },
  { value: "Low", icon: ChevronsDown },
]
const ACTIVITY_TABS: CardTab<ActivityTab>[] = [
  { value: "All", icon: List },
  { value: "Today", icon: CalendarDays },
  { value: "Earlier", icon: History },
]
/** As the bars on the Accounting page: pale, lime, strong, grey. */
const PROJECT_TONES = [5, 2, 1, 3] as const
const PROJECT_NAMES = OPEN_PROJECTS.map((p) => p.name)

export function HomePage() {
  return (
    <div className="flex flex-col">
      <Trail page="Overview" />
      <div className="mt-2">
        <PageHeader
          title="Welcome back, Ananya"
          status={<Badge variant="dashed">Example data</Badge>}
          actions={
            <PageActions>
              <Button size="lg" className="gap-4 ps-1.5 pe-6" render={<Link href="/tickets?new=1" />}>
                <Team />
                New ticket
              </Button>
            </PageActions>
          }
        />
      </div>
      <div className="mt-9 grid gap-1.5 xl:grid-cols-[minmax(0,2.6fr)_minmax(0,1fr)]">
        <PeriodCard
          wide
          start="Week"
          title="Tickets"
          className="lg:min-h-[400px]"
          head={() => ({ figure: String(OPEN_NOW), label: "Open tickets" })}
          legend={
            <>
              <Legend>
                <Key mark="bg-(--sf-chart-5)">Open</Key>
                <Key mark="bg-(--sf-chart-1)">In progress</Key>
              </Legend>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {KEY_FIGURES.map(({ label, value, href }) => (
                  <li key={label}>
                    <Link href={href} className="focus-visible:ring-ring rounded-control block outline-none hover:underline focus-visible:ring-2">
                      <span className="block text-lg leading-tight font-medium">{value}</span>
                      <span className="text-fg-muted block text-xs">{label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          }
        >
          {(p) => <TicketsChart period={p} />}
        </PeriodCard>
        <InsightCard
          name="Done"
          formatValue={percent}
          insights={HOME_INSIGHTS}
          action={
            <IconButton label="Open deployments" variant="ghost" size="lg" shape="pill" render={<Link href="/deployments" />}>
              <ArrowRight aria-hidden />
            </IconButton>
          }
        />
      </div>
      <div className="mt-1.5 grid gap-1.5 xl:grid-cols-3">
        <PeriodCard
          start="Week"
          title="Project progress"
          className="lg:min-h-[430px]"
          head={() => ({ figure: percent(DONE_NOW), label: "Done, all running projects" })}
          legend={
            <Legend className="sm:justify-end">
              <Key mark="bg-(--sf-chart-3)">Done</Key>
              <Key mark="bg-(--sf-chart-1)">Planned</Key>
            </Legend>
          }
        >
          {(p) => <ProgressChart period={p} />}
        </PeriodCard>
        <TabCard
          title="Open tickets by project"
          choice="priority"
          tabs={PRIORITY_TABS}
          start="All"
          className="lg:min-h-[430px]"
          head={(tab) => ({
            figure: String(BY_PROJECT[tab].reduce((a, b) => a + b, 0)),
            label: tab === "All" ? "Open tickets" : `Open, ${tab.toLowerCase()} priority`,
          })}
        >
          {(tab) => (
            <BarChart
              label="Open tickets by project"
              layout="single"
              legend={false}
              labels={PROJECT_NAMES}
              series={PROJECT_NAMES.map((name, i) => ({
                name,
                tone: PROJECT_TONES[i],
                data: BY_PROJECT[tab].map((v, j) => (j === i ? v : null)),
              }))}
              height={198}
            />
          )}
        </TabCard>
        <TabCard
          title="Latest activity"
          choice="day"
          tabs={ACTIVITY_TABS}
          start="All"
          className="lg:min-h-[430px]"
          head={(tab) => ({ figure: String(ACTIVITY_BY_DAY[tab].length), label: "Things that happened" })}
        >
          {(tab) => (
            <div className="min-h-[198px]">
              <ActivityFeed aria-label="Latest activity" items={ACTIVITY_BY_DAY[tab]} now={NOW} />
            </div>
          )}
        </TabCard>
      </div>
    </div>
  )
}

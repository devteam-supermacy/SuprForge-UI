"use client"
import {
  ActivityFeed,
  Badge,
  IconButton,
  ScrollRow,
} from "@solonomous/solonomous-supr-ui"
import {
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  ChartColumn,
  ChevronsDown,
  ChevronsUp,
  Equal,
  Folder,
  History,
  Layers,
  LifeBuoy,
  List,
  Smartphone,
  Store,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import { useState, type ReactNode } from "react"

import { BarLineChart } from "@/designs/home3/components/bar-line-chart"
import { ListBars, type ListBarsView } from "@/designs/home3/components/list-bars"
import { RangeChart } from "@/designs/home3/components/range-chart"
import type { Period } from "@/designs/home3/data/accounting"
import { NOW, PROJECTS, TICKETS, type TicketStage } from "@/designs/home3/data/example-data"
import { FIGURES } from "@/designs/home3/data/figures"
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
} from "@/designs/home3/data/home"

import {
  InsightCard,
  Key,
  Legend,
  Note,
  PeriodCard,
  TabCard,
  useNote,
  type CardTab,
} from "./dash-cards"
import { MainButton, PageTop, SectionTop } from "./page-top"
import { ProjectCard, STATUS_CHIPS, TicketCard } from "./work-cards"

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
const PROJECT_ICONS: Record<string, LucideIcon> = {
  storefront: Store,
  booking: CalendarCheck,
  helpdesk: LifeBuoy,
  mobile: Smartphone,
}
/** The open tickets of each project, for one priority. */
const projectItems = (tab: PriorityTab) =>
  OPEN_PROJECTS.map(({ id, name }, i) => {
    const Icon = PROJECT_ICONS[id] ?? Folder
    return { id, name, value: BY_PROJECT[tab][i] ?? 0, icon: <Icon aria-hidden className="size-4" /> }
  })

const PRIORITY_CHIPS = [
  { value: "All", label: "All" },
  { value: "High", label: "High" },
  { value: "Medium", label: "Medium" },
  { value: "Low", label: "Low" },
]

/** Cards side by side; the row runs on past the edge of the page and scrolls. */
const CardRow = ({ label, children }: { label: string; children: ReactNode[] }) => (
  <ScrollRow aria-label={label} controls={false} className="mt-5" rowClassName="items-stretch gap-1.5">
    {children.map((card, i) => (
      <div key={i} className="w-[310px] shrink-0 max-sm:w-[280px]">
        {card}
      </div>
    ))}
  </ScrollRow>
)

export function HomePage() {
  const [status, setStatus] = useState("all")
  const [priority, setPriority] = useState("All")
  const [tickets, setTickets] = useState(TICKETS)
  const [projectView, setProjectView] = useState<ListBarsView>("list")
  const projects = PROJECTS.filter((p) => status === "all" || p.status === status)
  const shown = tickets.filter((t) => priority === "All" || t.priority === priority)
  const move = (id: string, stage: TicketStage) =>
    setTickets((all) => all.map((t) => (t.id === id ? { ...t, stage } : t)))
  return (
    <div className="flex flex-col">
      <PageTop
        title="Workspace"
        action={
          <>
            <MainButton render={<Link href="/tickets?new=1" />}>New ticket</MainButton>
            <Badge variant="dashed">Example data</Badge>
          </>
        }
        figures={FIGURES.home}
      />
      <section aria-label="Projects" className="mt-10">
        <SectionTop
          title="Projects"
          count={projects.length}
          unit="projects"
          chips={{ label: "Status", value: status, onChange: setStatus, items: STATUS_CHIPS }}
        />
        <CardRow label="Projects">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </CardRow>
      </section>
      <section aria-label="Your tickets" className="mt-9">
        <SectionTop
          title="Your tickets"
          count={shown.length}
          unit="tickets"
          chips={{ label: "Priority", value: priority, onChange: setPriority, items: PRIORITY_CHIPS }}
        />
        <CardRow label="Your tickets">
          {shown.map((t, i) => (
            <TicketCard key={t.id} ticket={t} next={i === 0} onStage={(stage) => move(t.id, stage)} />
          ))}
        </CardRow>
      </section>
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
            <IconButton label="Open deployments" variant="ghost" size="lg" render={<Link href="/deployments" />}>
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
          legend={
            <IconButton
              label={projectView === "list" ? "Show projects as a chart" : "Show projects as a list"}
              variant="outline"
              onClick={() => setProjectView((v) => (v === "list" ? "bars" : "list"))}
            >
              {projectView === "list" ? <ChartColumn aria-hidden /> : <List aria-hidden />}
            </IconButton>
          }
        >
          {(tab) => <ListBars label="Open tickets by project" view={projectView} items={projectItems(tab)} />}
        </TabCard>
        <TabCard
          title="Latest activity"
          tone="inverse"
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

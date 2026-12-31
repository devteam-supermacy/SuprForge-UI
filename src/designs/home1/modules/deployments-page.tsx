"use client"
import {
  Button,
  IconButton,
} from "@solonomous/solonomous-supr-ui"
import { ArrowUpRight, FlaskConical, Globe, Info, RotateCw, TriangleAlert, Upload, type LucideIcon } from "lucide-react"
import { useState } from "react"

import { AuroraCard, type AuroraTone } from "@/designs/home1/components/aurora-card"
import { BarLineChart } from "@/designs/home1/components/bar-line-chart"
import { toast } from "@/designs/home1/components/message-toast"
import { useQuestionToast } from "@/designs/home1/components/question-toast"
import { thousands, type Period } from "@/designs/home1/data/accounting"
import { DEPLOYMENTS } from "@/designs/home1/data/example-data"
import { stateOf, STATES } from "@/designs/home1/data/pages"
import {
  SITE_FIGURES,
  SITE_INSIGHTS,
  VISITS,
  type Deployment,
} from "@/designs/home1/data/sites"

import { InsightCard, Key, Legend, Note, PeriodCard, Team, useNote } from "./dash-cards"
import { example, PageHead, IconDisc, Person, SectionHead, StatePill } from "./workspace-parts"

const when = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  hour12: true,
  timeZone: "Asia/Kolkata",
})
const visits = (v: number) => (v < 1000 ? String(v) : thousands(v / 1000))
const percent = (v: number) => `${Math.round(v)}%`

/** Asks first, then says that the site is live. */
function usePutLive() {
  const ask = useQuestionToast()
  return async (site: string) => {
    const yes = await ask({
      title: `Put ${site} live for everyone?`,
      icon: <Upload />,
      confirmLabel: "Put live",
    })
    if (yes) toast.success(`${site} is live`)
  }
}

function VisitsChart({ period }: { period: Period }) {
  const note = useNote()
  const data = VISITS[period]
  return (
    <div ref={note.chart}>
      <BarLineChart
        label="Visits as bars and first visits as a line"
        bars={{ name: "Visits", data: data.visits }}
        line={{ name: "First visits", data: data.first }}
        labels={data.labels}
        ticks={data.ticks}
        scale={data.scale}
        highlight={data.highlight}
        formatValue={visits}
        height={140}
        note={
          note.open
            ? {
                ...data.highlight,
                content: (
                  <Note
                    figure={visits(data.inside)}
                    change={data.change}
                    text="visits after a new version"
                    onClose={note.close}
                  />
                ),
              }
            : undefined
        }
      />
    </div>
  )
}

const VERSION_TONE: Partial<Record<string, AuroraTone>> = { failed: "rose", pending: "amber" }
const VERSION_ICON: Partial<Record<string, LucideIcon>> = { failed: TriangleAlert, pending: FlaskConical }

/** One version of a site: what waits or failed glows, and its button says what to do. */
function VersionCard({ version: d }: { version: Deployment }) {
  const putLive = usePutLive()
  const state = stateOf(d.status)
  return (
    <AuroraCard label={`${d.site}, ${d.place}`} tone={VERSION_TONE[d.status] ?? "plain"} className="flex min-h-[224px] flex-col p-3.5">
      <Person as="p" name={d.by} about={when.format(new Date(d.when))}>
        <StatePill mark={state.mark}>{state.label}</StatePill>
      </Person>
      <div className="my-auto flex items-center gap-4 py-4 ps-2">
        <IconDisc icon={VERSION_ICON[d.status] ?? Globe} />
        <div className="min-w-0">
          <h3 className="text-lg leading-tight">{d.site}</h3>
          <p className="mt-1 truncate text-xs">{d.address}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px]">{d.status === "failed" ? "Did not build" : d.place}</span>
        {d.status === "pending" ? (
          <Button size="sm" variant="cta" onClick={() => putLive(d.site)}>
            <Upload aria-hidden />
            Put live
          </Button>
        ) : d.status === "failed" ? (
          <Button size="sm" variant="cta" onClick={example}>
            <RotateCw aria-hidden />
            Build again
          </Button>
        ) : (
          <IconButton label={`Open ${d.site}`} size="sm" shape="pill" variant="outline" onClick={example}>
            <ArrowUpRight aria-hidden className="size-3.5" />
          </IconButton>
        )}
      </div>
    </AuroraCard>
  )
}

function VersionsSection() {
  const [status, setStatus] = useState("all")
  const shown = DEPLOYMENTS.filter((d) => status === "all" || d.status === status)
  return (
    <section aria-label="Versions" className="mt-7 flex flex-col gap-3">
      <SectionHead
        title="Versions"
        count={`${shown.length} versions`}
        marks={[STATES.active, STATES.pending, STATES.failed]}
        value={status}
        onValueChange={setStatus}
      />
      <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((d) => (
          <VersionCard key={d.id} version={d} />
        ))}
      </div>
    </section>
  )
}

export function DeploymentsPage() {
  const putLive = usePutLive()
  return (
    <div className="flex flex-col">
      <PageHead
        title="Sites"
        figures={SITE_FIGURES}
      >
        <Button size="lg" className="gap-4 ps-1.5 pe-6" onClick={() => putLive("Storefront")}>
          <Team />
          Put live
        </Button>
      </PageHead>
      <div className="mt-7 grid gap-2 xl:grid-cols-[minmax(0,2.6fr)_minmax(0,1fr)]">
        <PeriodCard
          wide
          start="Week"
          title="Visits of all live sites"
          className="lg:min-h-[400px]"
          head={(p) => ({ figure: visits(VISITS[p].total), label: "Visits" })}
          legend={
            <Legend>
              <Key mark="bg-(--sf-chart-5)">Visits</Key>
              <Key mark="bg-(--sf-chart-1)">First visits</Key>
            </Legend>
          }
        >
          {(p) => <VisitsChart period={p} />}
        </PeriodCard>
        <InsightCard
          name="Opened within a second"
          tone="sky"
          formatValue={percent}
          insights={SITE_INSIGHTS}
          action={
            <IconButton label="About this insight" variant="ghost" size="lg" shape="pill" onClick={example}>
              <Info aria-hidden />
            </IconButton>
          }
        />
      </div>
      <VersionsSection />
    </div>
  )
}

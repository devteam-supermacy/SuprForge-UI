"use client"
import {
  Alert,
  Avatar,
  Button,
  EmptyState,
  IconButton,
  StatusBadge,
  useConfirm,
  toast,
} from "@solonomous/solonomous-supr-ui"
import { ArrowUpRight, Info, RotateCw, Upload } from "lucide-react"
import { useState, type ReactNode } from "react"

import { BarLineChart } from "@/components/bar-line-chart"
import { NotchCard } from "@/components/notch-card"
import { thousands, type Period } from "@/data/accounting"
import { FIGURES } from "@/data/figures"
import {
  BY_PLACE,
  SITE_FIGURES,
  SITE_INSIGHTS,
  VISITS,
  type Deployment,
  type PlaceTab,
} from "@/data/sites"

import {
  example,
  InsightCard,
  Key,
  Legend,
  Note,
  PeriodCard,
  useNote,
} from "./dash-cards"
import { MainButton, PageTop, SectionTop } from "./page-top"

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
  const confirm = useConfirm()
  return async (site: string) => {
    const yes = await confirm({
      title: `Put ${site} live?`,
      description: "Everyone sees the new version at once.",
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

const PLACE_CHIPS: { value: PlaceTab; label: string }[] = [
  { value: "All", label: "All" },
  { value: "Production", label: "Production" },
  { value: "Staging", label: "Staging" },
]

/** One value of a version, under its name. */
function Field({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-fg-muted mb-1.5 text-xs">{name}</dt>
      <dd className="flex min-h-6 items-center gap-2 text-sm">{children}</dd>
    </div>
  )
}

/** One version of a site as a card as wide as the page. The one that waits to go live is the coloured one. */
function VersionCard({ version: d, onPutLive }: { version: Deployment; onPutLive: () => void }) {
  return (
    <NotchCard as="li" tone={d.status === "pending" ? "accent" : "surface"} bodyClassName="py-4">
      <div className="grid items-center gap-x-6 gap-y-4 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,2.6fr)_9.5rem]">
        <div className="flex min-w-0 items-center gap-4">
          <Avatar name={d.site} size="xl" tone="neutral" decorative />
          <div className="min-w-0">
            <h3 className="font-display truncate text-xl leading-tight">{d.site}</h3>
            <p className="text-fg-muted truncate text-sm">{d.address}</p>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-[1fr_1fr_1.6fr_1.5fr]">
          <Field name="Where">{d.place}</Field>
          <Field name="State">
            <StatusBadge status={d.status} />
          </Field>
          <Field name="Since">{when.format(new Date(d.when))}</Field>
          <Field name="By">
            <Avatar name={d.by} size="sm" tone="neutral" decorative />
            <span className="truncate">{d.by}</span>
          </Field>
        </dl>
        <div className="flex lg:justify-end">
          {d.status === "pending" ? (
            <Button variant="inverse" size="lg" onClick={onPutLive}>
              <Upload aria-hidden />
              Put live
            </Button>
          ) : d.status === "failed" ? (
            <Button variant="outline" shape="pill" size="lg" onClick={example}>
              <RotateCw aria-hidden />
              Build again
            </Button>
          ) : (
            <IconButton label={`About ${d.site}, ${d.place}`} variant="outline" size="lg" onClick={example}>
              <ArrowUpRight aria-hidden />
            </IconButton>
          )}
        </div>
      </div>
    </NotchCard>
  )
}

/** What is live and what waits on staging, with a search and a choice of the place. */
function Versions() {
  const putLive = usePutLive()
  const [text, setText] = useState("")
  const [place, setPlace] = useState<PlaceTab>("All")
  const shown = BY_PLACE[place].filter((d) =>
    `${d.site} ${d.address} ${d.status} ${d.by}`.toLowerCase().includes(text.trim().toLowerCase())
  )
  const clear = () => {
    setText("")
    setPlace("All")
  }
  return (
    <section aria-label="Versions" className="mt-9 flex flex-col gap-5">
      <SectionTop
        title="Versions"
        count={shown.length}
        unit={shown.length === 1 ? "version" : "versions"}
        search={{ value: text, onChange: setText, label: "Search sites" }}
        chips={{ label: "Where", value: place, onChange: setPlace, items: PLACE_CHIPS }}
      />
      {shown.some((d) => d.status === "failed") ? (
        <Alert tone="danger" size="compact" title="Booking app did not build" className="sm:w-fit">
          The staging version is the one from yesterday.
        </Alert>
      ) : null}
      {shown.length === 0 ? (
        <EmptyState
          title="No site found"
          description="Try another word or place."
          action={<Button variant="outline" onClick={clear}>Clear</Button>}
        />
      ) : (
        <ul className="grid gap-1.5">
          {shown.map((d) => (
            <VersionCard key={d.id} version={d} onPutLive={() => putLive(d.site)} />
          ))}
        </ul>
      )}
    </section>
  )
}

export function DeploymentsPage() {
  const putLive = usePutLive()
  return (
    <div className="flex flex-col">
      <PageTop
        title="Sites"
        action={
          <MainButton icon={Upload} onClick={() => putLive("Storefront")}>
            Put live
          </MainButton>
        }
        figures={FIGURES.deployments}
      />
      <div className="mt-9 grid gap-1.5 xl:grid-cols-[minmax(0,2.6fr)_minmax(0,1fr)]">
        <PeriodCard
          wide
          start="Week"
          title="Visits of all live sites"
          className="lg:min-h-[400px]"
          head={(p) => ({ figure: visits(VISITS[p].total), label: "Visits" })}
          legend={
            <>
              <Legend>
                <Key mark="bg-(--sf-chart-5)">Visits</Key>
                <Key mark="bg-(--sf-chart-1)">First visits</Key>
              </Legend>
              <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {SITE_FIGURES.map(({ label, value }) => (
                  <div key={label} className="flex flex-col-reverse">
                    <dt className="text-fg-muted text-xs">{label}</dt>
                    <dd className="text-lg leading-tight font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </>
          }
        >
          {(p) => <VisitsChart period={p} />}
        </PeriodCard>
        <InsightCard
          name="Opened within a second"
          formatValue={percent}
          insights={SITE_INSIGHTS}
          action={
            <IconButton label="About this insight" variant="ghost" size="lg" onClick={example}>
              <Info aria-hidden />
            </IconButton>
          }
        />
      </div>
      <Versions />
    </div>
  )
}

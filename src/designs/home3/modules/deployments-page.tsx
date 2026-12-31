"use client"
import {
  Alert,
  Button,
  EmptyState,
  IconButton,
  StatusBadge,
  ToggleGroup,
  toast,
  type ColumnDef,
} from "@solonomous/solonomous-supr-ui"
import { Info, Upload } from "lucide-react"
import { useState } from "react"

import { useAsk } from "@/designs/home3/components/ask-dialog"
import { FaceKey } from "@/designs/home3/components/face-key"
import { BarLineChart } from "@/designs/home3/components/bar-line-chart"
import { GlassBar } from "@/designs/home3/components/glass-bar"
import { PanelTable, rowActions } from "@/designs/home3/components/panel-table"
import { thousands, type Period } from "@/designs/home3/data/accounting"
import { FIGURES } from "@/designs/home3/data/figures"
import {
  BY_PLACE,
  SITE_FIGURES,
  SITE_INSIGHTS,
  VISITS,
  type Deployment,
  type PlaceTab,
} from "@/designs/home3/data/sites"

import { BulkActions } from "./bulk-actions"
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
  const confirm = useAsk()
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

const PLACES: PlaceTab[] = ["All", "Production", "Staging"]

const versionColumns = (putLive: (site: string) => void): ColumnDef<Deployment>[] => [
  {
    accessorKey: "site",
    header: "Site",
    cell: ({ row }) => (
      <span className="flex items-center gap-3">
        <FaceKey name={row.original.site} size="md" decorative />
        {row.original.site}
      </span>
    ),
  },
  { accessorKey: "address", header: "Address" },
  { accessorKey: "place", header: "Where" },
  {
    accessorKey: "when",
    header: "Since",
    cellClassName: "whitespace-nowrap",
    cell: ({ row }) => when.format(new Date(row.original.when)),
  },
  { accessorKey: "by", header: "By", cellClassName: "whitespace-nowrap" },
  {
    accessorKey: "status",
    header: "State",
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
  rowActions<Deployment>({
    label: (d) => `More about ${d.site}, ${d.place}`,
    button: (d) =>
      d.status === "pending" ? (
        <Button size="sm" shape="pill" variant="cta" onClick={() => putLive(d.site)}>
          Put live
        </Button>
      ) : d.status === "failed" ? (
        <Button size="sm" shape="pill" variant="outline" onClick={example}>
          Build again
        </Button>
      ) : null,
    items: () => [
      { label: "Open the site", onSelect: example },
      { label: "What changed", onSelect: example },
      { separator: true },
      { label: "Take down", danger: true, onSelect: example },
    ],
  }),
]

/** What is live and what waits on staging, with a search and a choice of the place. */
function Versions() {
  const putLive = usePutLive()
  const [text, setText] = useState("")
  const [place, setPlace] = useState<PlaceTab>("All")
  const found = (where: PlaceTab) =>
    BY_PLACE[where].filter((d) =>
      `${d.site} ${d.address} ${d.status} ${d.by}`.toLowerCase().includes(text.trim().toLowerCase())
    )
  const shown = found(place)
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
      />
      {shown.some((d) => d.status === "failed") ? (
        <Alert tone="danger" size="compact" title="Booking app did not build" className="sm:w-fit">
          The staging version is the one from yesterday.
        </Alert>
      ) : null}
      <PanelTable<Deployment>
        tab={
          <GlassBar variant="raised">
            <ToggleGroup
              label="Where"
              value={place}
              onValueChange={(v) => setPlace(v as PlaceTab)}
              items={PLACES.map((where) => ({
                value: where,
                label: (
                  <span className="flex items-center gap-2 sm:px-1.5">
                    {where}
                    <span className="grid h-5 min-w-5 place-items-center rounded-full border border-current/25 px-1 max-sm:hidden text-[11px] tabular-nums">
                      {found(where).length}
                    </span>
                  </span>
                ),
              }))}
            />
          </GlassBar>
        }
        columns={versionColumns(putLive)}
        data={shown}
        getRowId={(d) => d.id}
        caption="Versions"
        selectable
        getRowLabel={(d) => `${d.site}, ${d.place}`}
        bulkActions={(rows) => (
          <BulkActions count={rows.length} one="version" many="versions" more={["Build again", "What changed"]} remove="Take down" />
        )}
        searchable={false}
        paginate={false}
        emptyMessage={
          <EmptyState
            title="No site found"
            description="Try another word or place."
            action={<Button variant="outline" onClick={clear}>Clear</Button>}
          />
        }
      />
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

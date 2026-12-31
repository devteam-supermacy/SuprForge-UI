"use client"
import {
  Alert,
  Avatar,
  Button,
  IconButton,
  PageHeader,
  StatusBadge,
  useConfirm,
  toast,
  type ColumnDef,
} from "@solonomous/solonomous-supr-ui"

import { DataTable } from "@/designs/data-table"
import { FlaskConical, Globe, Info, Layers, RotateCw, Upload } from "lucide-react"

import { BarLineChart } from "@/designs/home2/components/bar-line-chart"
import { thousands, type Period } from "@/designs/home2/data/accounting"
import {
  BY_PLACE,
  SITE_FIGURES,
  SITE_INSIGHTS,
  VISITS,
  type Deployment,
  type PlaceTab,
} from "@/designs/home2/data/sites"

import {
  example,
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

const PLACE_TABS: CardTab<PlaceTab>[] = [
  { value: "All", icon: Layers },
  { value: "Production", icon: Globe },
  { value: "Staging", icon: FlaskConical },
]

function SitesTable({ place }: { place: PlaceTab }) {
  const putLive = usePutLive()
  const columns: ColumnDef<Deployment>[] = [
    {
      id: "site",
      header: "Site",
      // the address is part of the value, so that the search finds it
      accessorFn: (d) => `${d.site} ${d.address}`,
      cell: ({ row }) => (
        <span className="flex items-center gap-3">
          <Avatar name={row.original.site} size="lg" tone="neutral" decorative />
          <span className="min-w-0">
            <span className="block font-medium">{row.original.site}</span>
            <span className="text-fg-muted block text-xs">{row.original.address}</span>
          </span>
        </span>
      ),
    },
    ...(place === "All" ? [{ accessorKey: "place", header: "Where" } satisfies ColumnDef<Deployment>] : []),
    {
      accessorKey: "status",
      header: "State",
      cell: ({ row }) => <StatusBadge status={row.original.status} />,
    },
    {
      accessorKey: "when",
      header: "Since",
      cellClassName: "whitespace-nowrap",
      cell: ({ row }) => when.format(new Date(row.original.when)),
    },
    {
      accessorKey: "by",
      header: "By",
      cell: ({ row }) => (
        <span className="flex items-center gap-2 whitespace-nowrap">
          <Avatar name={row.original.by} size="sm" decorative />
          {row.original.by}
        </span>
      ),
    },
    {
      id: "action",
      header: <span className="sr-only">Action</span>,
      headerLabel: "Action",
      align: "right",
      cell: ({ row: { original: d } }) =>
        d.status === "pending" ? (
          <Button size="sm" variant="cta" onClick={() => putLive(d.site)}>
            <Upload aria-hidden />
            Put live
          </Button>
        ) : d.status === "failed" ? (
          <Button size="sm" variant="outline" onClick={example}>
            <RotateCw aria-hidden />
            Build again
          </Button>
        ) : (
          <IconButton label={`About ${d.site}`} size="sm" shape="pill" onClick={example}>
            <Info aria-hidden />
          </IconButton>
        ),
    },
  ]
  return (
    <div className="flex flex-col gap-4">
      {place === "Production" ? null : (
        <Alert tone="danger" size="compact" title="Booking app did not build" className="sm:w-fit">
          The staging version is the one from yesterday.
        </Alert>
      )}
      <DataTable<Deployment>
        columns={columns}
        data={BY_PLACE[place]}
        getRowId={(d) => d.id}
        caption={place === "All" ? "All sites" : place}
        paginate={false}
      />
    </div>
  )
}

export function DeploymentsPage() {
  const putLive = usePutLive()
  return (
    <div className="flex flex-col">
      <Trail page="Deployments" />
      <div className="mt-2">
        <PageHeader
          title="Sites"
          actions={
            <PageActions>
              <Button size="lg" className="gap-4 ps-1.5 pe-6" onClick={() => putLive("Storefront")}>
                <Team />
                Put live
              </Button>
            </PageActions>
          }
        />
      </div>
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
            <IconButton label="About this insight" variant="ghost" size="lg" shape="pill" onClick={example}>
              <Info aria-hidden />
            </IconButton>
          }
        />
      </div>
      <div className="mt-1.5 grid">
        <TabCard
          wide
          growable={false}
          title="What is live, and what waits on staging"
          choice="place"
          tabs={PLACE_TABS}
          start="All"
          head={(tab) => ({ figure: String(BY_PLACE[tab].length), label: "Versions" })}
          legend={
            <Legend>
              <Key mark="bg-success">Active</Key>
              <Key mark="bg-warning">Pending</Key>
              <Key mark="bg-danger">Failed</Key>
            </Legend>
          }
        >
          {(tab) => <SitesTable place={tab} />}
        </TabCard>
      </div>
    </div>
  )
}

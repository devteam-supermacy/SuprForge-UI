"use client"
import {
  Badge,
  toast,
  type ColumnDef,
} from "@solonomous/solonomous-supr-ui"

import { PanelTable, rowActions } from "@/designs/home3/components/panel-table"
import { STAGES, TICKETS, type Ticket } from "@/designs/home3/data/example-data"
import { FIGURES } from "@/designs/home3/data/figures"

import { BulkActions } from "./bulk-actions"
import { PageTop } from "./page-top"

const example = () => toast("This is example data")

const COLUMNS: ColumnDef<Ticket>[] = [
  { accessorKey: "id", header: "Number" },
  { accessorKey: "title", header: "Title", className: "min-w-52" },
  { accessorKey: "project", header: "Project", filter: "select" },
  { accessorKey: "priority", header: "Priority", filter: "select" },
  {
    accessorKey: "stage",
    header: "Stage",
    cell: ({ row }) => {
      const stage = STAGES.find((s) => s.id === row.original.stage)!
      return <Badge tone={stage.tone}>{stage.title}</Badge>
    },
  },
  { accessorKey: "owner", header: "Who" },
  rowActions<Ticket>({
    label: (t) => `More about ${t.id}`,
    items: (t) => [
      { label: "Open", onSelect: example },
      { label: `Write to ${t.owner}`, onSelect: example },
      { separator: true },
      { label: "Delete", danger: true, onSelect: example },
    ],
  }),
]

export function TicketsListPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageTop title="All tickets" description="Sort, filter and choose rows." figures={FIGURES.tickets} />
      <PanelTable<Ticket>
        columns={COLUMNS}
        data={TICKETS}
        getRowId={(t) => t.id}
        caption="Tickets"
        searchable
        selectable
        getRowLabel={(t) => t.title}
        bulkActions={(rows) => (
          <BulkActions count={rows.length} one="ticket" many="tickets" more={["Change stage", "Change priority", "Give to someone"]} />
        )}
        pageSize={6}
      />
    </div>
  )
}

"use client"
import {
  Badge,
  DataTable,
  type ColumnDef,
} from "@solonomous/solonomous-supr-ui"

import { STAGES, TICKETS, type Ticket } from "@/data/example-data"
import { FIGURES } from "@/data/figures"

import { PageTop } from "./page-top"

const COLUMNS: ColumnDef<Ticket>[] = [
  { accessorKey: "id", header: "Number" },
  { accessorKey: "title", header: "Title" },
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
]

export function TicketsListPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageTop title="All tickets" description="Sort, filter and choose rows." figures={FIGURES.tickets} />
      <DataTable<Ticket>
        columns={COLUMNS}
        data={TICKETS}
        getRowId={(t) => t.id}
        caption="Tickets"
        searchable
        selectable
        getRowLabel={(t) => t.title}
        bulkActions={(rows) => <span className="text-sm">{rows.length} chosen</span>}
        pageSize={6}
      />
    </div>
  )
}

"use client"
import {
  Badge,
  PageHeader,
  type ColumnDef,
} from "@solonomous/solonomous-supr-ui"

import { DataTable } from "@/designs/data-table"

import { STAGES, TICKETS, type Ticket } from "@/designs/home2/data/example-data"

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
      <PageHeader title="All tickets" description="Sort, filter and choose rows." />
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

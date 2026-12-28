"use client"
import { Avatar, Button, DataTable, PageHeader, Progress, type ColumnDef } from "@solonomous/solonomous-supr-ui"
import { Plus } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { AuroraCard } from "@/components/aurora-card"
import { DotFigure } from "@/components/dot-figure"
import { STAGES, TICKETS, type Ticket, type TicketStage } from "@/data/example-data"
import { PRIORITIES, STAGE_MARKS } from "@/data/pages"

import { Figures, Mark, PAGE_GRID, SectionHead, StatePill } from "./workspace-parts"

const COLUMNS: ColumnDef<Ticket>[] = [
  { accessorKey: "id", header: "Number", cellClassName: "whitespace-nowrap" },
  { accessorKey: "title", header: "Title", cellClassName: "min-w-44" },
  { accessorKey: "project", header: "Project", filter: "select" },
  {
    accessorKey: "priority",
    header: "Priority",
    filter: "select",
    cell: ({ row }) => (
      <span className="flex items-center gap-2">
        <Mark className={PRIORITIES.find((p) => p.id === row.original.priority)!.mark} />
        {row.original.priority}
      </span>
    ),
  },
  {
    accessorKey: "stage",
    header: "Stage",
    cell: ({ row }) => (
      <span className="flex">
        <StatePill mark={STAGE_MARKS[row.original.stage]}>{STAGES.find((s) => s.id === row.original.stage)!.title}</StatePill>
      </span>
    ),
  },
  {
    accessorKey: "owner",
    header: "Who",
    cell: ({ row }) => (
      <span className="flex items-center gap-2 whitespace-nowrap">
        <Avatar name={row.original.owner} size="sm" tone="neutral" decorative />
        {row.original.owner}
      </span>
    ),
  },
]
const inStage = (stage: TicketStage) => TICKETS.filter((t) => t.stage === stage).length
const BY_PROJECT = [...new Set(TICKETS.map((t) => t.project))].map((name) => ({
  name,
  count: TICKETS.filter((t) => t.project === name).length,
}))
const done = Math.round((inStage("completed") / TICKETS.length) * 100)

export function TicketsListPage() {
  const [stage, setStage] = useState("all")
  const shown = TICKETS.filter((t) => stage === "all" || t.stage === stage)
  return (
    <div className={PAGE_GRID}>
      <div className="flex min-w-0 flex-col gap-7">
        <PageHeader
          title="All tickets"
          actions={
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <Figures
                items={[
                  { value: TICKETS.length, label: "Tickets", change: 3 },
                  { value: TICKETS.filter((t) => t.priority === "High").length, label: "Urgent" },
                ]}
              />
              <Button variant="outline" size="lg" render={<Link href="/tickets?new=1" />}>
                <Plus aria-hidden className="size-4" />
                New ticket
              </Button>
            </div>
          }
        />
        <section aria-label="List" className="flex flex-col gap-3">
          <SectionHead
            title="List"
            count={`${shown.length} tickets`}
            marks={STAGES.map((s) => ({ id: s.id, label: s.title, mark: STAGE_MARKS[s.id] }))}
            value={stage}
            onValueChange={setStage}
          />
          <DataTable<Ticket>
            columns={COLUMNS}
            data={shown}
            getRowId={(t) => t.id}
            caption="Tickets"
            searchable
            selectable
            getRowLabel={(t) => t.title}
            bulkActions={(rows) => <span className="text-sm">{rows.length} chosen</span>}
            pageSize={6}
          />
        </section>
      </div>
      <AuroraCard label="Where they stand" className="p-2">
        <AuroraCard label="Completed" tone="meadow" className="flex min-h-[210px] flex-col p-4">
          <h2 className="text-xl">Completed</h2>
          <p className="text-xs">{inStage("completed")} of {TICKETS.length} tickets</p>
          <p className="mt-auto pt-6">
            <DotFigure size="lg">{done}%</DotFigure>
          </p>
          <Progress className="mt-3" value={done} aria-label={`${done}% of the tickets are completed`} />
        </AuroraCard>
        <div className="px-2 pt-4 pb-2">
          <h2 className="text-xl">By project</h2>
          <ul className="mt-3 grid grid-cols-2 gap-2">
            {BY_PROJECT.map((p) => (
              <li key={p.name} className="rounded-control bg-surface border-border-subtle border flex min-h-24 flex-col p-3">
                <DotFigure>{p.count}</DotFigure>
                <span className="mt-auto pt-2 text-xs">{p.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </AuroraCard>
    </div>
  )
}

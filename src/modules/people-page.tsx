"use client"
import {
  Avatar,
  DataTable,
  StatusBadge,
  type ColumnDef,
} from "@solonomous/solonomous-supr-ui"

import { PEOPLE } from "@/data/example-data"
import { FIGURES } from "@/data/figures"

import { MainButton, PageTop } from "./page-top"

type Person = (typeof PEOPLE)[number]

const COLUMNS: ColumnDef<Person>[] = [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => (
      <span className="flex items-center gap-2">
        <Avatar name={row.original.name} size="sm" decorative />
        {row.original.name}
      </span>
    ),
  },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "role", header: "Role", filter: "select" },
  {
    accessorKey: "status",
    header: "State",
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
]

export function PeoplePage() {
  return (
    <div className="flex flex-col gap-6">
      <PageTop
        title="Users"
        description="Who works here, and what they may do."
        action={<MainButton>New user</MainButton>}
        figures={FIGURES.people}
      />
      <DataTable<Person>
        columns={COLUMNS}
        data={PEOPLE}
        getRowId={(p) => p.id}
        caption="Users"
        searchable
        paginate={false}
      />
    </div>
  )
}

"use client"
import {
  Avatar,
  Button,
  PageHeader,
  StatusBadge,
  type ColumnDef,
} from "@solonomous/solonomous-supr-ui"

import { DataTable } from "@/designs/data-table"

import { PEOPLE } from "@/designs/home2/data/example-data"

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
      <PageHeader
        title="Users"
        description="Who works here, and what they may do."
        actions={<Button>New user</Button>}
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

"use client"
import {
  Avatar,
  StatusBadge,
  toast,
  type ColumnDef,
} from "@solonomous/solonomous-supr-ui"

import { PanelTable, rowActions } from "@/components/panel-table"
import { PEOPLE } from "@/data/example-data"
import { FIGURES } from "@/data/figures"

import { BulkActions } from "./bulk-actions"
import { MainButton, PageTop } from "./page-top"

type Person = (typeof PEOPLE)[number]

const example = () => toast("This is example data")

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
  rowActions<Person>({
    label: (p) => `More about ${p.name}`,
    items: () => [
      { label: "Open", onSelect: example },
      { label: "Change role", onSelect: example },
      { separator: true },
      { label: "Remove", danger: true, onSelect: example },
    ],
  }),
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
      <PanelTable<Person>
        columns={COLUMNS}
        data={PEOPLE}
        getRowId={(p) => p.id}
        caption="Users"
        selectable
        getRowLabel={(p) => p.name}
        bulkActions={(rows) => (
          <BulkActions count={rows.length} one="user" many="users" more={["Change role", "Invite again"]} remove="Remove" />
        )}
        searchable
        paginate={false}
      />
    </div>
  )
}

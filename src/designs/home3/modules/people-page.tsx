"use client"
import {
  Avatar,
  StatusBadge,
  toast,
  type ColumnDef,
} from "@solonomous/solonomous-supr-ui"
import { useMemo, useState } from "react"

import { PanelTable, rowActions } from "@/designs/home3/components/panel-table"
import { PEOPLE } from "@/designs/home3/data/example-data"
import { FIGURES } from "@/designs/home3/data/figures"

import { BulkActions } from "./bulk-actions"
import { NewUserSheet, type NewUser } from "./new-user-sheet"
import { MainButton, PageTop } from "./page-top"

type Person = (typeof PEOPLE)[number]

const ROLES = [...new Set(PEOPLE.map((p) => p.role))]
/** Which state each figure of the page counts. */
const COUNTED: Record<string, string> = { active: "active", invited: "pending", away: "inactive" }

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
  const [people, setPeople] = useState(PEOPLE)
  const [open, setOpen] = useState(false)
  const taken = useMemo(() => people.map((p) => p.email.toLowerCase()), [people])
  const add = (user: NewUser) => {
    setPeople((all) => [{ id: `p${all.length + 1}`, ...user, status: "pending" }, ...all])
    setOpen(false)
    toast.success(`${user.name} is invited`)
  }
  return (
    <div className="flex flex-col gap-6">
      <PageTop
        title="Users"
        description="Who works here, and what they may do."
        action={<MainButton onClick={() => setOpen(true)}>New user</MainButton>}
        figures={FIGURES.people.map((f) => ({ ...f, value: people.filter((p) => p.status === COUNTED[f.label]).length }))}
      />
      <PanelTable<Person>
        columns={COLUMNS}
        data={people}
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
      <NewUserSheet open={open} onOpenChange={setOpen} roles={ROLES} taken={taken} onAdd={add} />
    </div>
  )
}

"use client"
import {
  StatusBadge,
  type ColumnDef,
} from "@solonomous/solonomous-supr-ui"

import { KeyedDataTable } from "@/designs/home1/components/keyed-data-table"

import { PEOPLE, Row, Stack } from "../../demo"

type Person = {
  id: string
  name: string
  role: string
  dept: string
  status: string
}

const DEPTS = ["Engineering", "People", "Design", "Finance", "Interns"]
const STATUS = ["active", "pending", "active", "inactive", "active"]
const ROWS: Person[] = Array.from({ length: 24 }, (_, i) => {
  const p = PEOPLE[i % PEOPLE.length]!
  return {
    id: `r${i}`,
    name: i < 5 ? p.name : `${p.name.split(" ")[0]} Kumar ${i}`,
    role: p.role,
    dept: DEPTS[i % 5]!,
    status: STATUS[i % 5]!,
  }
})

const COLUMNS: ColumnDef<Person>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "role", header: "Role" },
  { accessorKey: "dept", header: "Department", filter: "select" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
]

export function Preview() {
  return (
    <KeyedDataTable<Person>
      columns={COLUMNS}
      data={ROWS.slice(0, 3)}
      getRowId={(r) => r.id}
      caption="People"
      paginate={false}
    />
  )
}

export function Variants() {
  return (
    <Stack>
      <Row label="Sortable, searchable and paged" col>
        <KeyedDataTable<Person>
          columns={COLUMNS}
          data={ROWS}
          getRowId={(r) => r.id}
          caption="People"
          searchable
          pageSize={5}
        />
      </Row>
      <Row label="With row selection and a bulk action" col>
        <KeyedDataTable<Person>
          columns={COLUMNS}
          data={ROWS.slice(0, 6)}
          getRowId={(r) => r.id}
          caption="Selectable people"
          selectable
          getRowLabel={(r) => r.name}
          bulkActions={(rows) => (
            <span className="text-sm">{rows.length} selected</span>
          )}
          paginate={false}
        />
      </Row>
      <Row label="Empty" col>
        <KeyedDataTable<Person>
          columns={COLUMNS}
          data={[]}
          caption="No people"
          emptyMessage="No people match."
          paginate={false}
        />
      </Row>
    </Stack>
  )
}

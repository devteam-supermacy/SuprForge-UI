"use client"
/* The kit's DataTable without its "unique key" warning, and with `SearchField` as its search box. Remove it when the kit gives
   its parts keys and its search box tokens (HANDBACK.md). */
import type { DataTableProps } from "@solonomous/solonomous-supr-ui/components/data-table/full"
import { DataTableCore, type AnyCapability } from "@solonomous/solonomous-supr-ui/components/data-table/core"
import { filtering } from "@solonomous/solonomous-supr-ui/components/data-table/filtering"
import { pagination } from "@solonomous/solonomous-supr-ui/components/data-table/pagination"
import { selection } from "@solonomous/solonomous-supr-ui/components/data-table/selection"
import { sorting } from "@solonomous/solonomous-supr-ui/components/data-table/sorting"
import { virtual } from "@solonomous/solonomous-supr-ui/components/data-table/virtual"
import { Fragment, useState, type ReactNode } from "react"

import { SearchField } from "./search-field"

export type KeyedDataTableProps<T> = DataTableProps<T>

/** The table puts these parts of its capabilities into lists. */
const LISTED = ["toolbar", "above", "nav"] as const

function keyed<C extends AnyCapability>(capability: C): C {
  return {
    ...capability,
    useSetup: (context) => {
      const setup = capability.useSetup(context)
      const { render } = setup
      if (!render) return setup
      return {
        ...setup,
        render: (view) => {
          const slots = { ...render(view) }
          for (const name of LISTED) {
            const part: ReactNode = slots[name]
            if (part !== undefined && part !== null) slots[name] = <Fragment key={capability.id}>{part}</Fragment>
          }
          return slots
        },
      }
    },
  }
}

interface Searched {
  setGlobalFilter?: (text: string) => void
  setPageIndex?: (index: number) => void
}

/** Keeps what is typed itself: the table hands its text back a moment later, when the rows are filtered. */
function TableSearch({ table }: { table: Searched }) {
  const [text, setText] = useState("")
  return (
    <SearchField
      className="min-w-56 flex-1 sm:max-w-xs"
      label="Search rows"
      value={text}
      onValueChange={(next) => {
        setText(next)
        table.setGlobalFilter?.(next)
        table.setPageIndex?.(0)
      }}
    />
  )
}

/** The kit's filtering, with `SearchField` in the place of its own search box. */
const searching: typeof filtering = {
  ...filtering,
  useSetup: (context) => {
    const { searchable = true, globalFilter } = context.props as { searchable?: boolean; globalFilter?: string }
    const setup = filtering.useSetup({ ...context, props: { ...context.props, searchable: false } })
    if (!searchable || globalFilter !== undefined) return setup
    return {
      ...setup,
      render: (view) => {
        const slots = setup.render?.(view)
        return {
          ...slots,
          toolbar: (
            <>
              <TableSearch table={view.table as Searched} />
              {slots?.toolbar}
            </>
          ),
        }
      },
    }
  },
}

// the same capabilities, in the same order, as the kit's full table
const FULL = [keyed(sorting), keyed(searching), keyed(pagination), keyed(selection), keyed(virtual)] as const

/** The kit's full `DataTable`: same props, same look but for the search box. */
export function KeyedDataTable<T extends object>(props: KeyedDataTableProps<T>) {
  return <DataTableCore<T, typeof FULL> {...props} capabilities={FULL} />
}

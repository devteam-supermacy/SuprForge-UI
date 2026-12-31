"use client"
/* The kit's DataTable, the same in look and props, without its "unique key" warning. `pnpm sync:designs` puts it in the place of
   the kit's in the copies. Remove it, and that step, when the kit gives its parts keys (HANDBACK.md). */
import { DataTableCore, type AnyCapability } from "@solonomous/solonomous-supr-ui/components/data-table/core"
import { filtering } from "@solonomous/solonomous-supr-ui/components/data-table/filtering"
import type { DataTableProps } from "@solonomous/solonomous-supr-ui/components/data-table/full"
import { pagination } from "@solonomous/solonomous-supr-ui/components/data-table/pagination"
import { selection } from "@solonomous/solonomous-supr-ui/components/data-table/selection"
import { sorting } from "@solonomous/solonomous-supr-ui/components/data-table/sorting"
import { virtual } from "@solonomous/solonomous-supr-ui/components/data-table/virtual"
import { Fragment, type ReactNode } from "react"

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

// the same capabilities, in the same order, as the kit's full table
const FULL = [keyed(sorting), keyed(filtering), keyed(pagination), keyed(selection), keyed(virtual)] as const

export function DataTable<T extends object>(props: DataTableProps<T>) {
  return <DataTableCore<T, typeof FULL> {...props} capabilities={FULL} />
}

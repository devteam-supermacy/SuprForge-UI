"use client"

import { Button, DropdownMenu, IconButton, Select, cn, type ColumnDef, type DataTableProps } from "@solonomous/solonomous-supr-ui"
import { DataTableCore, type AnyCapability } from "@solonomous/solonomous-supr-ui/components/data-table/core"
import { filtering } from "@solonomous/solonomous-supr-ui/components/data-table/filtering"
import { pagination } from "@solonomous/solonomous-supr-ui/components/data-table/pagination"
import { selection } from "@solonomous/solonomous-supr-ui/components/data-table/selection"
import { sorting } from "@solonomous/solonomous-supr-ui/components/data-table/sorting"
import { ChevronLeft, ChevronRight, Ellipsis } from "lucide-react"
import { Children, Fragment, cloneElement, isValidElement, useState, type ComponentProps, type ReactElement, type ReactNode } from "react"

import { CheckKey } from "./check-key"
import { SearchField } from "./search-field"
import { SelectionBar } from "./selection-bar"

/** How many page numbers are shown at once. */
const NUMBERS = 5

interface PageNavProps {
  /** From 0. */
  page: number
  count: number
  onPage: (page: number) => void
}

/** The pages as numbers in one bar. The page that is open is the coloured one. */
function PageNav({ page, count, onPage }: PageNavProps) {
  const first = Math.max(0, Math.min(page - Math.floor(NUMBERS / 2), count - NUMBERS))
  const shown = Array.from({ length: Math.min(NUMBERS, count) }, (_, i) => first + i)
  return (
    <nav
      aria-label="Pagination"
      className={`order-first flex w-fit items-center gap-1 rounded-pill bg-[var(--sf-table-pager-bg,var(--sf-surface-2))] p-1 ${KEPT}`}
    >
      <IconButton label="Previous page" size="sm" shape="pill" disabled={page === 0} onClick={() => onPage(page - 1)}>
        <ChevronLeft aria-hidden />
      </IconButton>
      {shown.map((p) => (
        <Button
          key={p}
          size="sm"
          shape="pill"
          variant={p === page ? "cta" : "outline"}
          className="min-w-11 tabular-nums"
          aria-label={`Page ${p + 1} of ${count}`}
          aria-current={p === page ? "page" : undefined}
          onClick={() => onPage(p)}
        >
          {p + 1}
        </Button>
      ))}
      <IconButton
        label="Next page"
        size="sm"
        shape="pill"
        variant="outline"
        disabled={page >= count - 1}
        onClick={() => onPage(page + 1)}
      >
        <ChevronRight aria-hidden />
      </IconButton>
    </nav>
  )
}

/** The kit's paging with numbers in place of "Page 1 of 2". */
const numbered: typeof pagination = {
  ...pagination,
  useSetup: (context) => {
    const setup = pagination.useSetup(context)
    return {
      ...setup,
      render: (view) => {
        const slots = setup.render?.(view) ?? {}
        if (!slots.nav) return slots
        const count: number = view.table.getPageCount()
        const size: number = context.props.pageSize ?? 10
        return {
          ...slots,
          nav:
            count > 1 ? (
              <PageNav
                page={Math.round((slots.positionOffset ?? 0) / size)}
                count={count}
                onPage={(p) => view.table.setPageIndex(p)}
              />
            ) : undefined,
        }
      },
    }
  },
}

/** The kit's table draws its filters as form fields; the kit's `Select` has a variant for a list filter. */
function asFilters(node: ReactNode): ReactNode {
  if (!isValidElement<{ children?: ReactNode }>(node)) return node
  if (node.type === Select) return cloneElement(node as ReactElement<ComponentProps<typeof Select>>, { variant: "filter", className: undefined })
  return node.type === Fragment ? <>{Children.map(node.props.children, asFilters)}</> : node
}

/** The kit's search and column filters, with the search in a `SearchField`. */
const searched: typeof filtering = {
  ...filtering,
  useSetup: (context) => {
    const { searchable = true, globalFilter } = context.props
    const [text, setText] = useState("")
    const own = searchable && globalFilter === undefined
    const setup = filtering.useSetup(own ? { ...context, props: { ...context.props, globalFilter: text } } : context)
    return {
      ...setup,
      render: (view) => {
        const slots = setup.render?.(view) ?? {}
        if (!own) return slots
        return {
          ...slots,
          toolbar: (
            <>
              <SearchField
                className="min-w-56 flex-1 sm:max-w-xs"
                label="Search rows"
                placeholder="Search…"
                value={text}
                onValueChange={(next) => {
                  setText(next)
                  view.table.setPageIndex(0)
                }}
              />
              {asFilters(slots.toolbar)}
            </>
          ),
        }
      },
    }
  },
}

/** Puts the checkbox of a cell in a `CheckKey`. */
function onKey(cell: ReactNode, className?: string): ReactNode {
  if (!isValidElement<{ className?: string; children?: ReactNode }>(cell)) return cell
  return cloneElement(cell, { className: cn(cell.props.className, className) }, <CheckKey className={KEPT}>{cell.props.children}</CheckKey>)
}

/** The kit's row selection with its actions in a bar at the bottom of the window. */
const floating: typeof selection = {
  ...selection,
  useSetup: (context) => {
    const setup = selection.useSetup(context)
    return {
      ...setup,
      render: (view) => {
        const drawn = setup.render?.(view) ?? {}
        const { headLead, rowLead } = drawn
        const slots = {
          ...drawn,
          headLead: onKey(headLead, cn(HEAD, HEAD_START)),
          rowLead: rowLead && ((...cell: Parameters<typeof rowLead>) => onKey(rowLead(...cell))),
        }
        if (!slots.above) return slots
        const { table, total } = view
        const chosen = table.getSelectedRowModel().rows.map((row: { original: unknown }) => row.original)
        return {
          ...slots,
          above: (
            <SelectionBar
              count={chosen.length}
              onClear={() => table.resetRowSelection(true)}
              onSelectAll={table.getIsAllRowsSelected() ? undefined : () => table.toggleAllRowsSelected(true)}
              total={total}
            >
              {context.props.bulkActions?.(chosen)}
            </SelectionBar>
          ),
        }
      },
    }
  },
}

/** The core table draws these slots as lists, so each gets a key. */
function keyed<C extends AnyCapability>(capability: C): C {
  return {
    ...capability,
    useSetup: (context) => {
      const setup = capability.useSetup(context)
      return {
        ...setup,
        render: (view) => {
          const slots = { ...setup.render?.(view) }
          for (const name of ["above", "nav"] as const)
            if (slots[name] != null) slots[name] = <Fragment key={capability.id}>{slots[name]}</Fragment>
          if (slots.toolbar != null)
            slots.toolbar = (
              <div key={capability.id} className={`flex min-w-0 flex-1 flex-wrap items-end gap-2 ${KEPT}`}>
                {slots.toolbar}
              </div>
            )
          return slots
        },
      }
    },
  }
}

const CAPABILITIES = [keyed(sorting), keyed(searched), keyed(numbered), keyed(floating)] as const

/** The skin's own values, kept under other names for what lies on the panel. */
const KEEP = "[--panel-table-surface:var(--sf-surface)] [--panel-table-line:var(--sf-border)]"
const KEPT = "[--sf-surface:var(--panel-table-surface)] [--sf-border:var(--panel-table-line)]"
/**
 * The frame of the kit's table is the panel. Its line is see-through and as wide as the free space, so the ground of the
 * frame shows there. All of this is plain CSS: the panel is there with the first paint, before any script.
 */
const PANEL =
  "[--sf-surface:var(--sf-table-panel-bg,var(--panel-table-surface))] [--sf-border:transparent] [--sf-table-frame-border:10px] " +
  "[--sf-surface-shadow:var(--sf-table-panel-shadow,0_0_#0000)] [--sf-table-head-bg:transparent] " +
  "[--sf-badge-soft-bg:transparent] [--sf-badge-px:0px]"
const CORNERS = "[--sf-radius-surface:var(--sf-table-panel-radius,24px)]"
/** Under a notch the two shoulders beside it have the upper corners. */
const CORNERS_BELOW = "[--sf-radius-surface:0_0_var(--sf-table-panel-radius,24px)_var(--sf-table-panel-radius,24px)]"

/** One piece of the head bar, behind the words of a header cell; the first and the last have the round ends. */
const HEAD =
  "relative isolate before:absolute before:inset-0 before:-z-10 before:content-[''] before:bg-[var(--panel-table-head)]"
const HEAD_START = "before:rounded-s-[var(--sf-table-head-radius,var(--sf-radius-pill))]"
const HEAD_END = "before:rounded-e-[var(--sf-table-head-radius,var(--sf-radius-pill))]"

const GROUND = "bg-[var(--sf-table-panel-bg,var(--panel-table-surface))]"
const SHOULDER = `min-w-0 flex-1 ${GROUND}`
/** The notch between the shoulders: the panel fills its two lower corners, so that they are round. */
const NOTCH =
  "relative max-w-full px-2.5 pb-2.5 " +
  "before:absolute before:bottom-0 before:left-0 before:size-[18px] before:content-[''] " +
  "before:[background:radial-gradient(circle_at_100%_0,transparent_17.5px,var(--sf-table-panel-bg,var(--panel-table-surface))_18px)] " +
  "after:absolute after:right-0 after:bottom-0 after:size-[18px] after:content-[''] " +
  "after:[background:radial-gradient(circle_at_0_0,transparent_17.5px,var(--sf-table-panel-bg,var(--panel-table-surface))_18px)]"

export type PanelTableProps<T> = Omit<DataTableProps<T>, "virtualized" | "density" | "className"> & {
  /** A choice for the whole table, such as a `GlassBar variant="raised"`, in a notch in the middle of the panel's upper edge. Use it with `searchable={false}`. */
  tab?: ReactNode
  /** For layout only. */
  className?: string
}

/** Gives every column its piece of the head bar, and what is drawn in a cell the skin's own lines. */
function onPanel<T>(columns: ColumnDef<T>[], selectable: boolean): ColumnDef<T>[] {
  return columns.map((column, i) => {
    const { cell, headerClassName } = column
    return {
      ...column,
      headerClassName: cn(HEAD, i === 0 && !selectable && HEAD_START, i === columns.length - 1 && HEAD_END, headerClassName),
      ...(cell ? { cell: (context) => <span className={`contents ${KEPT}`}>{cell(context)}</span> } : {}),
    }
  })
}

/** The kit's `DataTable` on a soft panel: its head is one bar with round ends, its pages are numbers under the panel. */
export function PanelTable<T extends object>({ className = "", tab, columns, ...table }: PanelTableProps<T>) {
  const props = { ...table, columns: onPanel(columns, table.selectable === true) } as DataTableProps<T>
  return (
    <div data-slot="panel-table" className={`min-w-0 [--panel-table-head:var(--sf-table-head-bg,var(--sf-surface-2))] ${KEEP} ${className}`}>
      {tab ? (
        <div className="flex">
          <span aria-hidden="true" className={`${SHOULDER} rounded-tl-[var(--sf-table-panel-radius,24px)] rounded-tr-[18px]`} />
          <div className={NOTCH}>{tab}</div>
          <span aria-hidden="true" className={`${SHOULDER} rounded-tl-[18px] rounded-tr-[var(--sf-table-panel-radius,24px)]`} />
        </div>
      ) : null}
      <div className={`${PANEL} ${tab ? CORNERS_BELOW : CORNERS}`}>
        <DataTableCore<T, typeof CAPABILITIES> {...props} className="gap-3.5" capabilities={CAPABILITIES} />
      </div>
    </div>
  )
}

/** The last column of a `PanelTable`: three dots that open a menu, and before them at most one button. */
export function rowActions<T>({
  label,
  items,
  button,
}: {
  /** The name of the menu for a screen reader, such as "More about T-101". */
  label: (row: T) => string
  items: (row: T) => ComponentProps<typeof DropdownMenu>["items"]
  button?: (row: T) => ReactNode
}): ColumnDef<T> {
  return {
    id: "actions",
    header: <span className="sr-only">Actions</span>,
    headerLabel: "Actions",
    align: "right",
    cell: ({ row: { original } }) => (
      <span className="flex items-center justify-end gap-1.5 whitespace-nowrap">
        {button?.(original)}
        <DropdownMenu
          align="end"
          trigger={
            <IconButton label={label(original)} size="sm" shape="pill">
              <Ellipsis aria-hidden />
            </IconButton>
          }
          items={items(original)}
        />
      </span>
    ),
  }
}

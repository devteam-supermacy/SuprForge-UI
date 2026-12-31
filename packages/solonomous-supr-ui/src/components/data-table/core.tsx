"use client"
import {
  tableFeatures,
  useTable,
  type ColumnDef as TanStackColumnDef,
  type RowData,
} from "@tanstack/react-table"
import {
  Fragment,
  useMemo,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react"

import { cn } from "../../lib/cn"
import {
  BODY_TYPE,
  CAPTION,
  CELL_PAD,
  FOOTER_EMPTY,
  FRAME,
  FRAME_FOCUS,
  HEAD,
  HEAD_FILL,
  HEAD_TYPE,
  HEAD_WEIGHT,
  ROW_HOVER,
  ROW_LINE,
  ROW_TONE,
  scrollRegion,
} from "../table-chrome"
import {
  colId,
  createReusingCoreRowModel,
  headerText,
  hasValue,
  valueOf,
  type AnyRow,
} from "./row-models"
import type { ColumnDef, DataTableCoreProps } from "./types"

/* ------------------------------------------------------------------------------------------------------------------
 * The core data table: columns + rows rendered as a semantic table, over TanStack Table v9's core row model only.
 * Everything else is a CAPABILITY, a separate module that the core never imports (sorting, filtering, pagination,
 * selection, virtual; `full.tsx` composes them all as the classic `DataTable`). A capability contributes TanStack
 * features and row models, table state, column options and render slots through the small interface below; a
 * product that needs only a sortable, paged table imports `core`, `sorting` and `pagination` and ships none of the
 * rest. `core.tsx` imports no capability module (a test checks the import graph, and a production bundle check
 * checks the output).
 * ---------------------------------------------------------------------------------------------------------------- */

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- capability plumbing is feature-set agnostic (each capability narrows it)
export type AnyTable = any

export type CapabilityId =
  "sorting" | "filtering" | "pagination" | "selection" | "virtual"

export interface CapabilityContext<P = Record<string, unknown>> {
  /** All props of the table (core props plus the props of every capability). */
  props: P
  columns: ColumnDef<never>[]
  data: unknown[]
  /** True when `props.virtualized` is set and the virtual capability is present. */
  virtual: boolean
  /** What this capability's `build` returned as `shared`. */
  shared: unknown
}

export interface BodyArgs {
  rows: AnyRow[]
  renderCells: (row: AnyRow, checkboxLabel: string | undefined) => ReactNode
  /** Accessible checkbox names for the given rendered rows (empty when there is no selection capability). */
  labelRows: (
    entries: { row: AnyRow; position: number }[]
  ) => Map<string, string>
  rowAttrs: (row: AnyRow) => Record<string, unknown>
  headerRow: ReactNode
  template: string
  caption: string | undefined
  colCount: number
  emptyMessage: ReactNode
  busy: boolean
  virtualized: boolean | { height?: number; rowHeight?: number } | undefined
  /** The table's `ariaLabel` prop, for the table element of a body that renders its own. */
  ariaLabel?: string
  /** density="compact" (13 px text, plain header, no row hover). */
  compact?: boolean
  /** The chrome classes of the core table (frame, header, row line and hover), so a body that renders its own table matches it. */
  chrome: TableChrome
}

/** The token-driven chrome classes the core table hands to a body that renders its own table (the virtual body). */
export interface TableChrome {
  /** Wrapper radius, fill and border (width from --sf-table-frame-border). */
  frame: string
  /** Header colour, bottom line and (comfortable) type. */
  head: string
  /** Header fill (--sf-table-head-bg; SuprWorks transparent, so a sticky header needs its own opaque fill). */
  headFill: string
  /** Body row line and (comfortable) hover. */
  row: string
  /** The table's text size and line height. */
  text: string
}

// The chrome class strings and their tokens live in ../table-chrome.ts, shared with the static Table.

/** "1 row", "n rows" (also "0 rows"). */
function rowCount(total: number): string {
  return `${total} ${total === 1 ? "row" : "rows"}`
}

function tableChrome(compact: boolean, toned: boolean): TableChrome {
  return {
    frame: FRAME,
    head: cn(HEAD, !compact && HEAD_TYPE),
    headFill: HEAD_FILL,
    row: cn(ROW_LINE, !compact && ROW_HOVER, toned && ROW_TONE),
    text: compact ? "text-[13px]" : BODY_TYPE,
  }
}

export interface CapabilitySlots {
  toolbar?: ReactNode
  /** Between the toolbar and the table (bulk actions). */
  above?: ReactNode
  /** The leading header cell (select all). Its presence makes the table render a leading cell per row. */
  headLead?: ReactNode
  rowLead?: (row: AnyRow, checkboxLabel: string | undefined) => ReactNode
  labelRows?: BodyArgs["labelRows"]
  headerCell?: (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- TanStack header of a feature set chosen at composition
    header: any,
    def: ColumnDef<never>
  ) => { ariaSort?: "ascending" | "descending"; content?: ReactNode } | null
  rowAttrs?: (row: AnyRow) => Record<string, unknown>
  busy?: boolean
  summary?: string
  /** Rows before the first rendered row (a page's offset), for row positions in checkbox names. */
  positionOffset?: number
  nav?: ReactNode
  /** Replaces the table body and the table element (the virtual capability). */
  body?: (args: BodyArgs) => ReactNode
}

export interface CapabilityView {
  table: AnyTable
  columns: ColumnDef<never>[]
  virtual: boolean
  /** The rows this table body shows (after every row-model capability; the page when paginated). */
  rows: AnyRow[]
  /** Row count before pagination (the matching rows). */
  total: number
}

export interface CapabilitySetup {
  state?: Record<string, unknown>
  options?: Record<string, unknown>
  /** The row model this capability makes the body show (pagination); the last one wins. */
  rows?: (table: AnyTable) => AnyRow[]
  render?: (view: CapabilityView) => CapabilitySlots
}

export interface TableCapability<P extends object = object> {
  /** Type-only: the props this capability adds to the table (see `CapabilityProps`). Never set at runtime. */
  readonly __props?: P
  id: CapabilityId
  /** TanStack features and row-model slots this capability registers (module scope, stable). */
  features: Record<string, unknown>
  /** Part of a column's shape signature (columns are rebuilt only when the signature changes). */
  signature?: (c: ColumnDef<never>, i: number) => string
  build?: (
    columns: ColumnDef<never>[],
    latest: () => ColumnDef<never>[]
  ) => {
    column?: (c: ColumnDef<never>, id: string) => Record<string, unknown>
    options?: Record<string, unknown>
    shared?: unknown
  }
  /** A hook: called once per render, in capability order. */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- props are the union of the core and the capability props
  useSetup: (ctx: CapabilityContext<any>) => CapabilitySetup
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- a capability of any props type
export type AnyCapability = TableCapability<any>

type UnionToIntersection<U> = (
  U extends unknown ? (x: U) => void : never
) extends (x: infer I) => void
  ? I
  : never

/** The props the chosen capabilities add, as one intersection (`unknown` for none). */
export type CapabilityProps<C extends readonly AnyCapability[]> =
  UnionToIntersection<
    C[number] extends infer U
      ? U extends TableCapability<infer P>
        ? P
        : never
      : never
  >

/** Props the table reads itself; each capability adds its own (`CapabilityProps`). */
export interface DataTableEngineProps<T> extends DataTableCoreProps<T> {
  capabilities?: readonly AnyCapability[]
}

const featureSets = new Map<string, unknown>()
function featuresFor(capabilities: readonly AnyCapability[]) {
  const key = capabilities.map((c) => c.id).join(",")
  let set = featureSets.get(key)
  if (!set) {
    set = tableFeatures({
      coreRowModel: createReusingCoreRowModel(),
      ...Object.assign({}, ...capabilities.map((c) => c.features)),
    } as never)
    featureSets.set(key, set)
  }
  return set as never
}

/**
 * Columns are rebuilt only when their SHAPE changes (ids, headers, flags), not when the caller passes a new array with
 * new inline functions each render: `cell` and `accessorFn` are read through a ref to the latest props. This keeps the
 * row models (sorting/filtering 100k rows) from recomputing on every parent render. Still prefer stable columns
 * (module scope or useMemo), see CONTRACT.md.
 */
function useStableColumns<T extends RowData>(
  columns: ColumnDef<T>[],
  capabilities: readonly AnyCapability[]
) {
  const latest = useRef(columns)
  // eslint-disable-next-line react-hooks/refs -- latest-props ref: accessors read the newest column functions at call time while the row models stay memoised on the column shape (see above)
  latest.current = columns
  const latestColumns = () => latest.current as unknown as ColumnDef<never>[]
  const signature =
    capabilities.map((c) => c.id).join(",") +
    "\u0003" +
    columns
      .map((c, i) =>
        [
          colId(c, i),
          headerText(c, i),
          hasValue(c) ? 1 : 0,
          ...capabilities.map(
            (cap) => cap.signature?.(c as unknown as ColumnDef<never>, i) ?? ""
          ),
        ].join("\u0001")
      )
      .join("\u0002")
  return useMemo(
    () => {
      const cols = columns as unknown as ColumnDef<never>[]
      // eslint-disable-next-line react-hooks/refs -- capability builders read the latest column functions when they build (same latest-props ref as above)
      const builds = capabilities.map((cap) => cap.build?.(cols, latestColumns))
      // eslint-disable-next-line react-hooks/refs -- the accessor reads the newest column functions at call time (latest-props ref)
      const tColumns = columns.map((c, i) => {
        const id = colId(c, i)
        const read = (row: T) => {
          const cur = latestColumns()[i] ?? c
          return valueOf(cur as unknown as ColumnDef<T>, row)
        }
        const def: Record<string, unknown> = {
          id,
          header: headerText(c, i),
          ...(hasValue(c) ? { accessorFn: read } : {}),
        }
        for (const b of builds)
          Object.assign(def, b?.column?.(c as unknown as ColumnDef<never>, id))
        return def as unknown as TanStackColumnDef<never, T, unknown>
      })
      const options: Record<string, unknown> = Object.assign(
        {},
        ...builds.map((b) => b?.options)
      )
      const shared: Record<string, unknown> = {}
      capabilities.forEach((cap, i) => (shared[cap.id] = builds[i]?.shared))
      return { tColumns, options, shared }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- rebuilt on shape change only (see above)
    [signature]
  )
}

const NO_CAPABILITIES: readonly AnyCapability[] = []

/**
 * The data table over a chosen set of capabilities. With none it is the core table: no sorting, filtering, paging,
 * selection or virtualization, and none of their code. Pass a stable `capabilities` array (module scope); its ids and
 * order must not change between renders.
 */
export function DataTableCore<
  T extends RowData,
  const C extends readonly AnyCapability[] = readonly [],
>(
  props: Omit<DataTableEngineProps<T>, "capabilities"> & {
    capabilities?: C
  } & CapabilityProps<C>
) {
  const {
    columns,
    data,
    toolbar,
    getRowId,
    caption,
    emptyMessage = "No rows match.",
    emptyPlacement = "body",
    className,
    density = "comfortable",
    ariaLabel,
    onRowClick,
    rowTone,
  } = props as DataTableEngineProps<T>
  const showRowCount =
    (props as DataTableEngineProps<T>).showRowCount ??
    (props as { paginate?: boolean }).paginate !== false
  const compact = density === "compact"
  const chrome = tableChrome(compact, rowTone !== undefined)
  // The table's accessible name, as the table element gets it: `ariaLabel` wins over `caption`.
  const frameName = ariaLabel || caption || undefined
  const virtualized = (props as { virtualized?: BodyArgs["virtualized"] })
    .virtualized
  const capabilities = props.capabilities ?? NO_CAPABILITIES
  const virtual =
    Boolean(virtualized) && capabilities.some((c) => c.id === "virtual")
  const { tColumns, options, shared } = useStableColumns(columns, capabilities)

  const setups = capabilities.map((cap) =>
    cap.useSetup({
      props: props as Record<string, unknown>,
      columns: columns as unknown as ColumnDef<never>[],
      data,
      virtual,
      shared: shared[cap.id],
    })
  )
  const state: Record<string, unknown> = Object.assign(
    {},
    ...setups.map((s) => s.state)
  )
  const setupOptions: Record<string, unknown> = Object.assign(
    {},
    ...setups.map((s) => s.options)
  )

  const table: AnyTable = useTable({
    features: featuresFor(capabilities),
    columns: tColumns,
    data,
    // Read by the core row model only when `data` changes, so an inline function costs nothing.
    getRowId: getRowId ?? ((_row: T, index: number) => String(index)),
    state,
    ...options,
    ...setupOptions,
  } as never)

  const rowsOf = setups
    .map((s) => s.rows)
    .filter(Boolean)
    .pop()
  const rows: AnyRow[] = rowsOf
    ? rowsOf(table)
    : (table.getRowModel().rows as AnyRow[])
  const total: number =
    typeof table.getPrePaginatedRowModel === "function"
      ? table.getPrePaginatedRowModel().rows.length
      : rows.length
  const cols = columns as unknown as ColumnDef<never>[]
  const view: CapabilityView = { table, columns: cols, virtual, rows, total }
  const slots = setups.map((s) => s.render?.(view) ?? {})
  const pick = <K extends keyof CapabilitySlots>(k: K) =>
    slots.map((s) => s[k]).filter((v) => v !== undefined && v !== null)

  const headLead = pick("headLead")[0]
  const hasLead = headLead !== undefined
  const colCount = columns.length + (hasLead ? 1 : 0)
  const template = [
    hasLead ? "2.5rem" : null,
    ...columns.map((c) => (c.width ? `${c.width}px` : "minmax(8rem,1fr)")),
  ]
    .filter(Boolean)
    .join(" ")
  const busy = pick("busy").some(Boolean)
  const labelRows: BodyArgs["labelRows"] = (entries) =>
    (pick("labelRows")[0] as BodyArgs["labelRows"] | undefined)?.(entries) ??
    new Map()
  const rowAttrs = (row: AnyRow): Record<string, unknown> =>
    Object.assign(
      {},
      getRowId ? { "data-row-id": row.id } : {},
      rowTone ? { "data-tone": rowTone(row.original as T) } : {},
      ...slots.map((s) => s.rowAttrs?.(row)),
      onRowClick ? rowClickAttrs(() => onRowClick(row.original as T)) : {}
    )

  const headerRow = (
    <tr
      role={virtual ? "row" : undefined}
      aria-rowindex={virtual ? 1 : undefined}
      className={cn(virtual && "grid")}
      style={virtual ? { gridTemplateColumns: template } : undefined}
    >
      {headLead as ReactNode}
      {table.getHeaderGroups()[0]?.headers.map(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any -- TanStack header of a feature set chosen at composition
        (header: any, i: number) => {
          const def = cols[i]
          if (!def) return null
          const cell = slots
            .map((s) => s.headerCell?.(header, def))
            .find((c) => c)
          return (
            <th
              key={header.id}
              scope="col"
              role={virtual ? "columnheader" : undefined}
              aria-sort={cell?.ariaSort}
              className={cn(
                compact
                  ? "px-3 py-2 font-normal whitespace-nowrap"
                  : `${CELL_PAD} ${HEAD_WEIGHT}`,
                def.align === "right" && "text-right",
                def.className,
                def.headerClassName
              )}
            >
              {cell?.content ?? def.header}
            </th>
          )
        }
      )}
    </tr>
  )

  const renderCells = (row: AnyRow, checkboxLabel: string | undefined) => (
    <>
      {slots.map((s, i) => (
        <RowLead key={i}>{s.rowLead?.(row, checkboxLabel)}</RowLead>
      ))}
      {columns.map((c, i) => (
        <td
          key={colId(c, i)}
          role={virtual ? "cell" : undefined}
          className={cn(
            "text-fg",
            compact ? "px-3 py-1.5" : CELL_PAD,
            virtual && "flex min-w-0 items-center truncate",
            c.align === "right" && "justify-end text-right tabular-nums",
            c.className,
            c.cellClassName
          )}
        >
          {c.cell
            ? c.cell({
                row: { original: row.original as T },
                getValue: () => valueOf(c, row.original as T),
              })
            : String(valueOf(c, row.original as T) ?? "")}
        </td>
      ))}
    </>
  )

  const offset = (pick("positionOffset")[0] as number | undefined) ?? 0
  const toolbarParts = pick("toolbar")
  const body = pick("body")[0] as CapabilitySlots["body"] | undefined
  const pageLabels = virtual
    ? new Map<string, string>()
    : labelRows(rows.map((row, i) => ({ row, position: offset + i + 1 })))
  const summary = (pick("summary")[0] as string | undefined) ?? rowCount(total)
  const navParts = pick("nav") as ReactNode[]

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {toolbarParts.length > 0 || toolbar ? (
        <div className="flex flex-wrap items-end gap-2">
          {keyed(toolbarParts as ReactNode[])}
          {toolbar}
        </div>
      ) : null}

      {keyed(pick("above") as ReactNode[])}

      {virtual && body ? (
        body({
          rows,
          renderCells,
          labelRows,
          rowAttrs,
          headerRow,
          template,
          caption,
          colCount,
          emptyMessage,
          busy,
          virtualized,
          compact,
          ariaLabel,
          chrome,
        })
      ) : (
        <div
          className={cn(
            chrome.frame,
            "overflow-x-auto",
            frameName && FRAME_FOCUS
          )}
          aria-busy={busy || undefined}
          {...scrollRegion(frameName)}
        >
          <table
            {...(compact ? { "data-density": "compact" } : {})}
            {...(ariaLabel ? { "aria-label": ariaLabel } : {})}
            className={cn("w-full border-collapse", chrome.text)}
          >
            {caption ? (
              <caption className={CAPTION}>
                <span className="sr-only">{caption}</span>
              </caption>
            ) : null}
            <thead className={cn(chrome.headFill, chrome.head)}>
              {headerRow}
            </thead>
            <tbody>
              {rows.length === 0 ? (
                emptyPlacement === "after" ? null : (
                  <tr>
                    <td
                      colSpan={colCount}
                      className="text-fg-muted px-3 py-10 text-center"
                    >
                      {emptyMessage}
                    </td>
                  </tr>
                )
              ) : (
                rows.map((row) => (
                  <tr
                    key={row.id}
                    {...rowAttrs(row)}
                    className={cn(
                      "data-[selected]:bg-accent-soft transition-colors",
                      chrome.row,
                      onRowClick &&
                        "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                    )}
                  >
                    {renderCells(row, pageLabels.get(row.id))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
          {rows.length === 0 && emptyPlacement === "after"
            ? emptyMessage
            : null}
        </div>
      )}

      {/* With neither the count nor a pager the row has no children (FOOTER_EMPTY); a pager alone keeps a spacer so
          it stays at the end. */}
      <div
        className={cn(
          "text-fg-muted flex flex-wrap items-center justify-between gap-2 text-sm",
          FOOTER_EMPTY
        )}
      >
        {showRowCount ? (
          <span aria-live="polite">{summary}</span>
        ) : navParts.length > 0 ? (
          <span />
        ) : null}
        {keyed(navParts)}
      </div>
    </div>
  )
}

/** The parts the capabilities give to one slot, each with a key: they come in the fixed order of the capabilities. */
function keyed(parts: ReactNode[]): ReactNode[] {
  return parts.map((part, i) => <Fragment key={i}>{part}</Fragment>)
}

/** Click and Enter on a row; a click or key that starts on a control inside the row stays with that control. */
function rowClickAttrs(activate: () => void): Record<string, unknown> {
  // React bubbles events through portals: a target outside the row's own DOM (a menu or dialog opened from the row)
  // is treated like a control, so it never activates the row.
  const fromControl = (e: { target: EventTarget; currentTarget: Element }) =>
    e.target !== e.currentTarget &&
    (!e.currentTarget.contains(e.target as Node) ||
      (e.target as Element).closest?.(
        "button, a, input, select, textarea, label, [role=checkbox], [role=button], [role=menuitem]"
      ) != null)
  return {
    tabIndex: 0,
    onClick: (e: MouseEvent) => {
      if (!fromControl(e as never)) activate()
    },
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key === "Enter" && !fromControl(e as never)) activate()
    },
  }
}

/** A capability's leading cell, passed through (keeps the cells of several capabilities keyed). */
function RowLead({ children }: { children: ReactNode }) {
  return <>{children}</>
}

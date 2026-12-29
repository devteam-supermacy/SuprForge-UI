"use client"

import { Input } from "@solonomous/solonomous-supr-ui/components/input"
import { Search } from "lucide-react"

export interface SearchFieldProps {
  /** What is searched, for a screen reader: "Search projects". */
  label: string
  value: string
  onValueChange: (value: string) => void
  /** Default "Search…". */
  placeholder?: string
  disabled?: boolean
  /** For layout only. */
  className?: string
}

const PILL =
  "relative flex h-control-lg w-full min-w-0 cursor-text items-center gap-3 rounded-pill p-[5px] pe-4 " +
  "[background:var(--sf-search-bg,var(--sf-field-fill,var(--sf-surface)))] hover:[background:var(--sf-search-hover,var(--sf-search-bg,var(--sf-field-fill,var(--sf-surface))))] " +
  "[box-shadow:var(--sf-search-shadow,var(--sf-field-shadow,none))] " +
  "[-webkit-backdrop-filter:var(--sf-search-backdrop,none)] [backdrop-filter:var(--sf-search-backdrop,none)] " +
  "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:disabled]:opacity-50"

/** The rim may be a gradient, which a border cannot be: a filled layer, of which the mask leaves only the edge. */
const RIM =
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:p-[var(--sf-search-rim-width,1px)] " +
  "before:[background:var(--sf-search-rim,var(--sf-control-border))] " +
  "before:[mask:linear-gradient(currentColor_0_0)_content-box_exclude,linear-gradient(currentColor_0_0)]"

/** A pill of glass to search in, its glass on a round light in front. Pressing it anywhere starts the typing. */
export function SearchField({ label, value, onValueChange, placeholder = "Search…", disabled, className = "" }: SearchFieldProps) {
  return (
    <label className={`${PILL} ${RIM} ${className}`}>
      <span
        aria-hidden="true"
        className="text-fg grid aspect-square h-full shrink-0 place-items-center rounded-full [background:var(--sf-search-orb,var(--sf-surface-2))] [box-shadow:var(--sf-search-orb-shadow,none)]"
      >
        <Search className="size-4" />
      </span>
      <Input
        type="search"
        variant="bare"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={(event) => onValueChange(event.target.value)}
      />
    </label>
  )
}

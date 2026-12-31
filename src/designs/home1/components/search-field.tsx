"use client"

import { Input } from "@solonomous/solonomous-supr-ui/components/input"
import { Search } from "lucide-react"

import { IconPill } from "./icon-pill"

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

/** A pill of glass to search in, its glass on a round light in front. Pressing it anywhere starts the typing. */
export function SearchField({ label, value, onValueChange, placeholder = "Search…", disabled, className = "" }: SearchFieldProps) {
  return (
    <IconPill icon={<Search />} className={className}>
      <Input
        type="search"
        variant="bare"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={(event) => onValueChange(event.target.value)}
      />
    </IconPill>
  )
}

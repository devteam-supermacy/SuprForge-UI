"use client"
import { IconButton, Input, cn } from "@solonomous/solonomous-supr-ui"
import { Search, X } from "lucide-react"

export interface SearchFieldProps {
  value: string
  onValueChange: (value: string) => void
  /** Name of the field for a screen reader. */
  label: string
  /** Default "Search…". */
  placeholder?: string
  /** Enter, or the round button. Without it both put the cursor into the field: for a list that follows while one writes. */
  onSubmit?: (value: string) => void
  /** For layout only. */
  className?: string
}

/** A pill to search in, with a round button at its end. */
export function SearchField({ value, onValueChange, label, placeholder = "Search…", onSubmit, className }: SearchFieldProps) {
  return (
    <form
      data-slot="search-field"
      onSubmit={(e) => {
        e.preventDefault()
        if (onSubmit) onSubmit(value)
        else e.currentTarget.querySelector("input")?.focus()
      }}
      className={cn(
        "rounded-pill h-control-md flex min-w-0 items-center ps-5",
        "bg-[var(--sf-search-bg,var(--sf-field-fill,var(--sf-surface)))] [box-shadow:var(--sf-search-shadow,var(--sf-shadow-2))]",
        "has-[input:focus-visible]:outline-ring has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-0",
        className
      )}
    >
      <Input
        type="text"
        role="searchbox"
        enterKeyHint="search"
        variant="bare"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        className="h-full min-w-0 flex-1"
      />
      {value ? (
        <IconButton
          label="Clear the search"
          size="xs"
          shape="pill"
          className="shrink-0"
          onClick={(e) => {
            // the button goes away with the text, so the cursor returns to the field
            e.currentTarget.closest("form")?.querySelector("input")?.focus()
            onValueChange("")
          }}
        >
          <X aria-hidden />
        </IconButton>
      ) : null}
      <IconButton label={label} type="submit" variant="primary" shape="pill" className="ms-2 shrink-0">
        <Search aria-hidden />
      </IconButton>
    </form>
  )
}

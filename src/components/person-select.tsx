import { Avatar } from "@solonomous/solonomous-supr-ui/components/avatar"
import { Button } from "@solonomous/solonomous-supr-ui/components/button"
import { DropdownMenu } from "@solonomous/solonomous-supr-ui/components/dropdown-menu"
import { Check, ChevronDown } from "lucide-react"

export interface PersonSelectProps {
  /** What is chosen here, for a screen reader: "Status of Send proposal". The chosen value is added to it. */
  label: string
  /** Whose it is: the picture in front of the value. */
  person: string
  /** Address of the picture; without it the initials. */
  src?: string
  value: string
  options: { value: string; label: string }[]
  onValueChange: (value: string) => void
  /** For layout only. */
  className?: string
}

const BAR =
  "flex h-control-lg min-w-0 cursor-pointer items-center gap-2.5 rounded-pill border p-[5px] pe-3.5 text-start text-fg outline-none " +
  "[border-color:var(--sf-control-border)] [background:var(--sf-field-fill,var(--sf-surface))] [box-shadow:var(--sf-field-shadow,none)] " +
  "[font-size:var(--sf-control-text,var(--sf-text-sm))] focus-visible:ring-2 focus-visible:ring-ring"

/** A bar with a person in front of a value; pressing it anywhere opens the list of values. */
export function PersonSelect({ label, person, src, value, options, onValueChange, className = "" }: PersonSelectProps) {
  const chosen = options.find((o) => o.value === value)?.label ?? ""
  return (
    <DropdownMenu
      trigger={
        <Button variant="unstyled" aria-label={`${label}, ${person}: ${chosen}`} className={`${BAR} ${className}`}>
          <Avatar name={person} src={src} size="md" tone="neutral" decorative />
          <span className="min-w-0 flex-1 truncate">{chosen}</span>
          <ChevronDown aria-hidden className="size-4 shrink-0" />
        </Button>
      }
      items={options.map((o) => ({
        label: o.label,
        icon: o.value === value ? <Check aria-hidden className="size-4" /> : <span aria-hidden="true" className="block size-4" />,
        onSelect: () => onValueChange(o.value),
      }))}
    />
  )
}

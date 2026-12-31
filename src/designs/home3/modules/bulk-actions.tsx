"use client"

/* What can be done with the chosen rows of a table, the same on every page. */
import { Button, DropdownMenu, toast } from "@solonomous/solonomous-supr-ui"
import { Ellipsis, Mail, Pencil, Printer, Trash2, type LucideIcon } from "lucide-react"

import { useAsk } from "@/designs/home3/components/ask-dialog"

const example = () => toast("This is example data")

/** On a phone only the icon is seen; the word is still read out. */
function Action({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <>
      <Icon aria-hidden className="size-4" />
      <span className="max-sm:sr-only">{label}</span>
    </>
  )
}

export function BulkActions({
  count,
  one,
  many,
  more,
  remove = "Delete",
}: {
  count: number
  /** The name of one row and of several, such as "ticket" and "tickets". */
  one: string
  many: string
  /** The entries of the menu "More". */
  more: string[]
  remove?: string
}) {
  const confirm = useAsk()
  const ask = async () => {
    const yes = await confirm({
      title: `${remove} ${count} ${count === 1 ? one : many}?`,
      description: "This cannot be undone.",
      confirmLabel: remove,
      tone: "danger",
    })
    if (yes) example()
  }
  return (
    <>
      <DropdownMenu
        side="top"
        trigger={
          <Button variant="outline" size="md">
            <Action icon={Ellipsis} label="More" />
          </Button>
        }
        items={more.map((label) => ({ label, onSelect: example }))}
      />
      <Button variant="outline" size="md" onClick={example}>
        <Action icon={Mail} label="Send" />
      </Button>
      <Button variant="outline" size="md" onClick={() => window.print()}>
        <Action icon={Printer} label="Print" />
      </Button>
      <Button variant="outline" size="md" onClick={example}>
        <Action icon={Pencil} label="Edit" />
      </Button>
      <Button variant="danger" size="md" onClick={ask}>
        <Action icon={Trash2} label={remove} />
      </Button>
    </>
  )
}

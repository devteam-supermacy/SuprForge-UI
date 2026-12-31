"use client"
import {
  Badge,
  Board,
  Button,
  Dialog,
  Input,
  Textarea,
  toast,
  type BoardMove,
} from "@solonomous/solonomous-supr-ui"
import { TicketPlus } from "lucide-react"
import { useState } from "react"

import { DialogHead } from "@/designs/home3/components/ask-dialog"
import { FaceKey } from "@/designs/home3/components/face-key"
import { STAGES, TICKETS, type Ticket, type TicketStage } from "@/designs/home3/data/example-data"
import { FIGURES } from "@/designs/home3/data/figures"

import { MainButton, PageTop } from "./page-top"

const TONE = { High: "danger", Medium: "warning", Low: "neutral" } as const

export function TicketsBoardPage({ openNew }: { openNew: boolean }) {
  const [tickets, setTickets] = useState(TICKETS)
  const [open, setOpen] = useState(openNew)
  const [title, setTitle] = useState("")
  const move = ({ itemId, toColumnId, toIndex }: BoardMove) =>
    setTickets((all) => {
      const ticket = all.find((t) => t.id === itemId)
      if (!ticket) return all
      const stage = toColumnId as TicketStage
      const rest = all.filter((t) => t.id !== itemId)
      const column = rest.filter((t) => t.stage === stage)
      column.splice(toIndex, 0, { ...ticket, stage })
      return [...rest.filter((t) => t.stage !== stage), ...column]
    })
  const add = () => {
    setTickets((all) => [
      { id: `T-${101 + all.length}`, title: title.trim(), project: "Storefront", priority: "Medium", owner: "Ananya Rao", stage: "pending" },
      ...all,
    ])
    setTitle("")
    setOpen(false)
    toast.success("Ticket added")
  }
  return (
    <div className="flex flex-col gap-6">
      <PageTop
        title="Tickets"
        description="Drag a card to another column."
        action={<MainButton onClick={() => setOpen(true)}>New ticket</MainButton>}
        figures={FIGURES.tickets}
      />
      <Board
        aria-label="Tickets"
        columns={STAGES.map((stage) => ({
          ...stage,
          items: tickets.filter((t) => t.stage === stage.id),
        }))}
        getItemId={(t: Ticket) => t.id}
        getItemLabel={(t: Ticket) => t.title}
        renderCard={(t: Ticket) => (
          <div className="flex flex-col gap-2 text-sm">
            <span className="font-medium">{t.title}</span>
            <span className="text-fg-muted flex items-center gap-2 text-xs">
              {t.id}
              <Badge tone={TONE[t.priority]}>{t.priority}</Badge>
            </span>
            <span className="text-fg-muted flex items-center gap-2 pt-1 text-xs">
              <FaceKey name={t.owner} size="sm" decorative />
              {t.owner}
            </span>
          </div>
        )}
        onMove={(to) => move(to)}
      />
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title={<DialogHead icon={<TicketPlus />}>New ticket</DialogHead>}
        description="Say what is wrong or what you need."
        footer={
          <>
            <Button variant="outline" size="lg" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button size="lg" disabled={!title.trim()} onClick={add}>
              Add ticket
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Textarea label="What happens" hint="The page, and what you expected" />
        </div>
      </Dialog>
    </div>
  )
}

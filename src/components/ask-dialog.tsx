"use client"

import { Button, Dialog, cn } from "@solonomous/solonomous-supr-ui"
import { Check, TriangleAlert } from "lucide-react"
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react"

export interface AskOptions {
  title: ReactNode
  /** What will happen. */
  description?: ReactNode
  /** Default "Confirm". */
  confirmLabel?: string
  /** Default "Cancel". */
  cancelLabel?: string
  /** `danger` for what cannot be undone. */
  tone?: "primary" | "danger"
}
export interface AskDialogProps extends AskOptions {
  open: boolean
  /** True for yes; false for Cancel, Escape, the cross and a press outside. */
  onAnswer: (yes: boolean) => void
}

const ICON =
  "grid size-11 shrink-0 place-items-center rounded-[var(--sf-ask-icon-radius,var(--sf-radius-pill))] [box-shadow:var(--sf-ask-icon-shadow,none)]"

export interface DialogHeadProps {
  /** A `lucide-react` icon. */
  icon: ReactNode
  tone?: "primary" | "danger"
  children: ReactNode
}

/** The `title` of a dialog with a sign before it, so that every dialog begins in the same way. */
export function DialogHead({ icon, tone = "primary", children }: DialogHeadProps) {
  return (
    <span className="flex items-center gap-3.5">
      <span aria-hidden="true" className={cn(ICON, "[&_svg]:size-5", tone === "danger" ? "bg-danger-soft text-danger-text" : "bg-surface-2 text-fg")}>
        {icon}
      </span>
      {children}
    </span>
  )
}

/** A question with two answers. The keyboard starts on Cancel. */
export function AskDialog({ open, onAnswer, title, description, confirmLabel = "Confirm", cancelLabel = "Cancel", tone = "primary" }: AskDialogProps) {
  const cancel = useRef<HTMLButtonElement>(null)
  const danger = tone === "danger"
  const Icon = danger ? TriangleAlert : Check
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onAnswer(false)
      }}
      initialFocus={cancel}
      className="max-w-[28rem]"
      title={
        <DialogHead tone={tone} icon={<Icon />}>
          {title}
        </DialogHead>
      }
      description={description}
      footer={
        <>
          <Button ref={cancel} variant="outline" size="lg" onClick={() => onAnswer(false)}>
            {cancelLabel}
          </Button>
          <Button variant={danger ? "danger" : "primary"} size="lg" onClick={() => onAnswer(true)}>
            {confirmLabel}
          </Button>
        </>
      }
    />
  )
}

export type AskFn = (options: AskOptions) => Promise<boolean>
const AskContext = createContext<AskFn | null>(null)

/** Hosts `useAsk()` for everything below it. Once per app. */
export function AskProvider({ children }: { children: ReactNode }) {
  // the question stays while the dialog closes, so that its words do not vanish first
  const [question, setQuestion] = useState<AskOptions | null>(null)
  const [open, setOpen] = useState(false)
  const waiting = useRef<((yes: boolean) => void) | null>(null)
  const answer = useCallback((yes: boolean) => {
    waiting.current?.(yes)
    waiting.current = null
    setOpen(false)
  }, [])
  useEffect(
    () => () => {
      waiting.current?.(false)
      waiting.current = null
    },
    []
  )
  const ask = useCallback<AskFn>(
    (options) =>
      new Promise((resolve) => {
        waiting.current?.(false)
        waiting.current = resolve
        setQuestion(options)
        setOpen(true)
      }),
    []
  )
  return (
    <AskContext.Provider value={ask}>
      {children}
      {question ? <AskDialog {...question} open={open} onAnswer={answer} /> : null}
    </AskContext.Provider>
  )
}

/** `await ask({ title, description, tone: "danger" })` is true for yes. It takes what the kit's `useConfirm` takes. */
export function useAsk(): AskFn {
  const ask = useContext(AskContext)
  if (!ask) throw new Error("useAsk needs <AskProvider> above it")
  return ask
}

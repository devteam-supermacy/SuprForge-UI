"use client"

import { Check, Info, TriangleAlert, X } from "lucide-react"
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react"

import { PillToast, PillToastButton } from "./pill-toast"

export type MessageTone = "neutral" | "success" | "danger" | "info"

/** The options of the kit's `toast()`, and an icon. */
export interface MessageOptions {
  description?: ReactNode
  /** Milliseconds before it closes; 0 or Infinity keeps it until dismissed. Default 5000. */
  duration?: number
  /** Runs `onClick`, then closes the message. */
  action?: { label: ReactNode; onClick: () => void }
  /** `high`: a screen reader says it at once. Default `high` for an error, else `low`. */
  priority?: "low" | "high"
  /** An icon of `lucide-react`; else the one of the tone. */
  icon?: ReactNode
}

interface Message extends MessageOptions {
  id: string
  title: ReactNode
  tone: MessageTone
  closing: boolean
}

const ICON: Record<MessageTone, ReactNode> = {
  neutral: <Info />,
  success: <Check />,
  danger: <TriangleAlert />,
  info: <Info />,
}
/** So many at once; the oldest makes room. */
const LIMIT = 3

const NONE: Message[] = []
let messages = NONE
let count = 0
const listeners = new Set<() => void>()
const change = (next: Message[]) => {
  messages = next
  listeners.forEach((listener) => listener())
}
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function add(tone: MessageTone, title: ReactNode, options: MessageOptions = {}) {
  const id = `message-${++count}`
  const open = messages.filter((m) => !m.closing)
  const full = open.length >= LIMIT ? open[0]!.id : undefined
  change([...messages.map((m) => (m.id === full ? { ...m, closing: true } : m)), { ...options, id, title, tone, closing: false }])
  return id
}
/** Folds up one message, or all of them. */
const dismiss = (id?: string) => change(messages.map((m) => (id === undefined || m.id === id ? { ...m, closing: true } : m)))
const remove = (id: string) => change(messages.filter((m) => m.id !== id))

/** Called as the kit's `toast`, from anywhere: `toast(title, options?)`, `.success`, `.error`, `.info`, `.dismiss(id?)`. */
export const toast = Object.assign((title: ReactNode, options?: MessageOptions) => add("neutral", title, options), {
  success: (title: ReactNode, options?: MessageOptions) => add("success", title, options),
  error: (title: ReactNode, options?: MessageOptions) => add("danger", title, options),
  info: (title: ReactNode, options?: MessageOptions) => add("info", title, options),
  dismiss,
})

function MessageToast({ message: m }: { message: Message }) {
  const [held, setHeld] = useState(false)
  const close = useCallback(() => dismiss(m.id), [m.id])
  const closed = useCallback(() => remove(m.id), [m.id])
  const time = m.duration ?? 5000

  // It waits while the keyboard is on it, and starts again when the pointer moves over it. A pointer that only rests there
  // does not keep it: the message often comes up under the button that was just pressed.
  const restart = useRef(() => {})
  useEffect(() => {
    if (held || m.closing || time <= 0 || !Number.isFinite(time)) return
    let timer = setTimeout(close, time)
    restart.current = () => {
      clearTimeout(timer)
      timer = setTimeout(close, time)
    }
    return () => {
      clearTimeout(timer)
      restart.current = () => {}
    }
  }, [held, m.closing, time, close])

  return (
    <div
      data-part="slot"
      className="flex max-w-full items-end pt-2"
      onPointerMove={(event) => {
        if (event.movementX !== 0 || event.movementY !== 0) restart.current()
      }}
      onFocus={(event) => setHeld(event.target.matches(":focus-visible"))}
      onBlur={() => setHeld(false)}
    >
      <PillToast
        role={(m.priority ?? (m.tone === "danger" ? "high" : "low")) === "high" ? "alert" : undefined}
        className="pointer-events-auto"
        icon={m.icon ?? ICON[m.tone]}
        closing={m.closing}
        onClosed={closed}
        buttons={
          <>
            {m.action ? (
              <PillToastButton
                variant="strong"
                onClick={() => {
                  m.action!.onClick()
                  close()
                }}
              >
                {m.action.label}
              </PillToastButton>
            ) : null}
            <PillToastButton variant="quiet" label="Dismiss" onClick={close}>
              <X aria-hidden />
            </PillToastButton>
          </>
        }
      >
        {m.title}
        {m.description ? <div className="text-xs">{m.description}</div> : null}
      </PillToast>
    </div>
  )
}

/** Shows what `toast()` says, at the bottom of the window in the middle. Mount once, in the root layout. */
export function MessageToaster() {
  const shown = useSyncExternalStore(subscribe, () => messages, () => NONE)
  return (
    <div
      role="region"
      aria-label="Messages"
      aria-live="polite"
      data-slot="message-toaster"
      className="pointer-events-none fixed inset-x-4 bottom-[var(--sf-toast-bottom,1rem)] z-toast flex flex-col items-center transition-[bottom] duration-(--sf-duration-base) ease-sf motion-reduce:transition-none print:hidden"
    >
      {shown.map((m) => (
        <MessageToast key={m.id} message={m} />
      ))}
    </div>
  )
}

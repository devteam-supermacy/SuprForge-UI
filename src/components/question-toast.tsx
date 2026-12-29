"use client"

import { Button } from "@solonomous/solonomous-supr-ui/components/button"
import { Check, CircleQuestionMark, X } from "lucide-react"
import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react"

export interface QuestionToastOptions {
  /** The whole question in a few words, with what will happen: "Put Storefront live for everyone?" */
  title: string
  /** An icon of `lucide-react` in front of the question. */
  icon?: ReactNode
  /** What the tick does, for a screen reader and as a tip. Default "Yes". */
  confirmLabel?: string
  /** The same for the cross. Default "No". */
  cancelLabel?: string
}

/** Resolves `true` for the tick, `false` for the cross or Escape. */
export type AskFn = (options: QuestionToastOptions) => Promise<boolean>

export interface QuestionToastProviderProps {
  children: ReactNode
}

interface Asked extends QuestionToastOptions {
  id: number
  resolve: (yes: boolean) => void
}

const AskContext = createContext<{ ask: (options: QuestionToastOptions, owner: object) => Promise<boolean>; drop: (owner: object) => void } | null>(null)

const TRAY =
  "fixed right-4 bottom-4 z-toast flex max-w-[calc(100vw-2rem)] items-center gap-1.5 rounded-[2rem] p-1.5 outline-none print:hidden " +
  "[background:var(--sf-question-tray,var(--sf-overlay))] [box-shadow:var(--sf-question-tray-shadow,var(--sf-shadow-dialog))] " +
  "[-webkit-backdrop-filter:var(--sf-question-tray-backdrop,none)] [backdrop-filter:var(--sf-question-tray-backdrop,none)] " +
  "transition-[opacity,translate] duration-(--sf-duration-base) ease-sf motion-reduce:transition-none starting:translate-y-2 starting:opacity-0"
const PILL =
  "flex min-h-12 min-w-0 items-center gap-2.5 rounded-[1.5rem] py-2 ps-4 pe-5 text-sm " +
  "text-(color:--sf-question-fg,var(--sf-on-fill)) [background:var(--sf-question-bg,var(--sf-fill))] [box-shadow:var(--sf-question-shadow,none)]"
const ROUND =
  "grid size-12 shrink-0 cursor-pointer place-items-center rounded-full outline-none [&_svg]:size-4 " +
  "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg " +
  "transition-[background-color,box-shadow] duration-(--sf-duration-fast) ease-sf"
const NO =
  "text-fg [background:var(--sf-question-no-bg,var(--sf-surface-2))] [box-shadow:var(--sf-question-no-shadow,none)] " +
  "hover:[background:var(--sf-question-no-hover,var(--sf-surface-3))]"
const YES = "bg-fill text-on-fill hover:[background:var(--sf-fill-hover)] [box-shadow:var(--sf-fill-shadow,none)]"

function QuestionToast({ asked, onAnswer }: { asked: Asked; onAnswer: (yes: boolean) => void }) {
  const title = useId()
  const tray = useRef<HTMLDivElement>(null)
  const no = useRef<HTMLButtonElement>(null)

  // focus starts on the cross, so that Enter never says yes by accident, and goes back to where it was
  useEffect(() => {
    const before = document.activeElement
    const own = tray.current
    no.current?.focus({ preventScroll: true })
    return () => {
      const now = document.activeElement
      const free = !now || now === document.body || own?.contains(now)
      if (free && before instanceof HTMLElement && before.isConnected) before.focus({ preventScroll: true })
    }
  }, [])

  // other messages stand above the question
  useEffect(() => {
    const root = document.documentElement
    const old = root.style.getPropertyValue("--sf-toast-bottom")
    const lift = () => root.style.setProperty("--sf-toast-bottom", `${(tray.current?.offsetHeight ?? 60) + 24}px`)
    lift()
    window.addEventListener("resize", lift)
    return () => {
      window.removeEventListener("resize", lift)
      if (old) root.style.setProperty("--sf-toast-bottom", old)
      else root.style.removeProperty("--sf-toast-bottom")
    }
  }, [])

  const yesLabel = asked.confirmLabel ?? "Yes"
  const noLabel = asked.cancelLabel ?? "No"
  return (
    <div
      ref={tray}
      role="alertdialog"
      aria-labelledby={title}
      data-slot="question-toast"
      className={TRAY}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return
        event.stopPropagation()
        onAnswer(false)
      }}
    >
      <p id={title} className={PILL}>
        <span aria-hidden="true" className="shrink-0 [&_svg]:size-4">
          {asked.icon ?? <CircleQuestionMark />}
        </span>
        <span className="min-w-0 text-balance break-words">{asked.title}</span>
      </p>
      <Button ref={no} variant="unstyled" aria-label={noLabel} title={noLabel} className={`${ROUND} ${NO}`} onClick={() => onAnswer(false)}>
        <X aria-hidden />
      </Button>
      <Button variant="unstyled" aria-label={yesLabel} title={yesLabel} className={`${ROUND} ${YES}`} onClick={() => onAnswer(true)}>
        <Check aria-hidden />
      </Button>
    </div>
  )
}

/** Hosts `useQuestionToast()` for everything below it. Mount once per app. */
export function QuestionToastProvider({ children }: QuestionToastProviderProps) {
  const [asked, setAsked] = useState<Asked | null>(null)
  const open = useRef<{ asked: Asked; owner: object } | null>(null)
  const count = useRef(0)

  const answer = useCallback((yes: boolean) => {
    open.current?.asked.resolve(yes)
    open.current = null
    setAsked(null)
  }, [])

  const [api] = useState(() => ({
    ask: (options: QuestionToastOptions, owner: object) =>
      new Promise<boolean>((resolve) => {
        // a second question answers the first with no
        open.current?.asked.resolve(false)
        const next = { ...options, id: ++count.current, resolve }
        open.current = { asked: next, owner }
        setAsked(next)
      }),
    drop: (owner: object) => {
      if (open.current?.owner === owner) answer(false)
    },
  }))

  return (
    <AskContext.Provider value={api}>
      {children}
      {asked ? <QuestionToast key={asked.id} asked={asked} onAnswer={answer} /> : null}
    </AskContext.Provider>
  )
}

/** `await ask({ title })` is true for yes. When the part that asked leaves the page, its question goes too, as a no. */
export function useQuestionToast(): AskFn {
  const api = useContext(AskContext)
  if (!api) throw new Error("useQuestionToast needs <QuestionToastProvider> above it")
  const [owner] = useState(() => ({}))
  useEffect(() => () => api.drop(owner), [api, owner])
  return useCallback((options) => api.ask(options, owner), [api, owner])
}

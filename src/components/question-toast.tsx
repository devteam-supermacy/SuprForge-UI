"use client"

import { Check, CircleQuestionMark, X } from "lucide-react"
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"

import { PillToast, PillToastButton } from "./pill-toast"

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

interface QuestionToastProps {
  asked: Asked
  /** It is answered and folds up. */
  closing: boolean
  onAnswer: (yes: boolean) => void
  onClosed: () => void
}

function QuestionToast({ asked, closing, onAnswer, onClosed }: QuestionToastProps) {
  const place = useRef<HTMLDivElement>(null)
  const no = useRef<HTMLButtonElement>(null)

  // focus starts on the cross, so that Enter never says yes by accident, and goes back to where it was
  useEffect(() => {
    if (closing) return
    const before = document.activeElement
    const own = place.current
    no.current?.focus({ preventScroll: true })
    return () => {
      const now = document.activeElement
      const free = !now || now === document.body || own?.contains(now)
      if (free && before instanceof HTMLElement && before.isConnected) before.focus({ preventScroll: true })
    }
  }, [closing])

  // messages stand above the question meanwhile, also when it grows to two lines
  useLayoutEffect(() => {
    const root = document.documentElement
    const old = root.style.getPropertyValue("--sf-toast-bottom")
    const lift = () => root.style.setProperty("--sf-toast-bottom", `${(place.current?.offsetHeight ?? 60) + 24}px`)
    lift()
    const watch = new ResizeObserver(lift)
    if (place.current) watch.observe(place.current)
    return () => {
      watch.disconnect()
      if (old) root.style.setProperty("--sf-toast-bottom", old)
      else root.style.removeProperty("--sf-toast-bottom")
    }
  }, [])

  return (
    <div ref={place} className="pointer-events-none fixed inset-x-4 bottom-4 z-toast flex justify-center print:hidden">
      <PillToast
        role="alertdialog"
        className="pointer-events-auto"
        icon={asked.icon ?? <CircleQuestionMark />}
        closing={closing}
        onClosed={onClosed}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return
          event.stopPropagation()
          onAnswer(false)
        }}
        buttons={
          <>
            <PillToastButton ref={no} variant="quiet" label={asked.cancelLabel ?? "No"} onClick={() => onAnswer(false)}>
              <X aria-hidden />
            </PillToastButton>
            <PillToastButton variant="strong" label={asked.confirmLabel ?? "Yes"} onClick={() => onAnswer(true)}>
              <Check aria-hidden />
            </PillToastButton>
          </>
        }
      >
        {asked.title}
      </PillToast>
    </div>
  )
}

/** Hosts `useQuestionToast()` for everything below it. Mount once per app. */
export function QuestionToastProvider({ children }: QuestionToastProviderProps) {
  const [shown, setShown] = useState<{ asked: Asked; closing: boolean } | null>(null)
  const open = useRef<{ asked: Asked; owner: object } | null>(null)
  const count = useRef(0)

  const answer = useCallback((yes: boolean) => {
    open.current?.asked.resolve(yes)
    open.current = null
    setShown((now) => now && { ...now, closing: true })
  }, [])
  const clear = useCallback(() => setShown((now) => (now?.closing ? null : now)), [])

  const [api] = useState(() => ({
    ask: (options: QuestionToastOptions, owner: object) =>
      new Promise<boolean>((resolve) => {
        // a second question answers the first with no
        open.current?.asked.resolve(false)
        const next = { ...options, id: ++count.current, resolve }
        open.current = { asked: next, owner }
        setShown({ asked: next, closing: false })
      }),
    drop: (owner: object) => {
      if (open.current?.owner === owner) answer(false)
    },
  }))

  return (
    <AskContext.Provider value={api}>
      {children}
      {shown ? <QuestionToast key={shown.asked.id} {...shown} onAnswer={answer} onClosed={clear} /> : null}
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

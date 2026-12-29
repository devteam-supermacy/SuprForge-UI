"use client"

import { Button } from "@solonomous/solonomous-supr-ui/components/button"
import { useId, useLayoutEffect, useRef, type KeyboardEventHandler, type ReactNode, type Ref } from "react"

export interface PillToastProps {
  /** An icon of `lucide-react`: it comes first, alone. */
  icon: ReactNode
  children: ReactNode
  /** `PillToastButton`s beside the pill. */
  buttons: ReactNode
  /** It folds up; `onClosed` is called when it is gone. */
  closing: boolean
  onClosed: () => void
  /** `alertdialog` for a question, `alert` for something urgent; it is then named by its words. */
  role?: "alertdialog" | "alert"
  onKeyDown?: KeyboardEventHandler<HTMLDivElement>
  /** For layout only. */
  className?: string
}

const TRAY =
  "flex w-fit max-w-[calc(100vw-2rem)] items-center rounded-[2rem] p-1.5 outline-none print:hidden " +
  "[background:var(--sf-question-tray,var(--sf-overlay))] [box-shadow:var(--sf-question-tray-shadow,var(--sf-shadow-dialog))] " +
  "[-webkit-backdrop-filter:var(--sf-question-tray-backdrop,none)] [backdrop-filter:var(--sf-question-tray-backdrop,none)]"
const PILL =
  "flex min-h-12 min-w-0 items-center rounded-[1.5rem] py-2 ps-4 pe-5 text-sm " +
  "text-(color:--sf-question-fg,var(--sf-on-fill)) [background:var(--sf-question-bg,var(--sf-fill))] [box-shadow:var(--sf-question-shadow,none)]"

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"
/** When the icon has stood alone long enough to be seen, the words open beside it, and then the buttons. */
const OPEN_AT = 420
const ANSWERS_AT = 600
const GROW = 480
const END = ANSWERS_AT + GROW
/** It closes the same way backwards, a little faster. */
const CLOSE_RATE = 1.6

/** Every move lasts until the end of the last one, so that all of them can be played backwards together. */
const timing = (delay: number, duration: number, easing: string): KeyframeAnimationOptions => ({
  delay,
  duration,
  endDelay: END - delay - duration,
  easing,
  fill: "backwards",
})

/** First the icon alone, on its round ground; then the pill grows to its full width, from the middle to both sides. */
function unfold(tray: HTMLElement) {
  const part = (name: string) => tray.querySelector<HTMLElement>(`[data-part="${name}"]`)!
  const [pill, icon, label, words, answers] = ["pill", "icon", "label", "words", "answers"].map(part) as [HTMLElement, HTMLElement, HTMLElement, HTMLElement, HTMLElement]
  // all sizes are read before anything moves
  const full = { label: label.getBoundingClientRect(), answers: answers.getBoundingClientRect().width, end: getComputedStyle(pill).paddingInlineEnd }
  const start = getComputedStyle(pill).paddingInlineStart
  const width = `${full.label.width}px`
  const grow = timing(OPEN_AT, GROW, EASE)
  // in a pile the others make room for it
  const slot = tray.parentElement?.dataset.part === "slot" ? tray.parentElement : null
  const height = `${slot?.getBoundingClientRect().height ?? 0}px`
  return [
    ...(slot ? [slot.animate([{ height: "0px" }, { height }], timing(0, 240, EASE))] : []),
    tray.animate([{ opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1 }], timing(0, 320, "cubic-bezier(0.34, 1.5, 0.64, 1)")),
    icon.animate([{ rotate: "-20deg" }, { rotate: "12deg" }, { rotate: "0deg" }], timing(0, 420, "ease-out")),
    pill.animate([{ paddingInlineEnd: start }, { paddingInlineEnd: full.end }], grow),
    label.animate(
      [
        { width: "0px", height: "20px", overflow: "clip" },
        { width, height: `${full.label.height}px`, overflow: "clip" },
      ],
      grow
    ),
    // the words keep their full width meanwhile, so that they do not break into other lines
    words.animate([{ width, opacity: 0 }, { width, opacity: 1 }], grow),
    answers.animate(
      [
        { width: "0px", opacity: 0, overflow: "clip" },
        { width: `${full.answers}px`, opacity: 1, overflow: "clip" },
      ],
      timing(ANSWERS_AT, GROW, EASE)
    ),
  ]
}

/** The shape and the movement of `QuestionToast` and `MessageToaster`: a pill of words on a tray of glass, with round buttons. */
export function PillToast({ icon, children, buttons, closing, onClosed, role, onKeyDown, className = "" }: PillToastProps) {
  const words = useId()
  const tray = useRef<HTMLDivElement>(null)
  const moves = useRef<Animation[]>([])

  useLayoutEffect(() => {
    if (!tray.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const all = unfold(tray.current)
    moves.current = all
    return () => {
      moves.current = []
      all.forEach((move) => move.cancel())
    }
  }, [])

  // folds up from where it is, also when it was still opening
  useLayoutEffect(() => {
    if (!closing) return
    let gone = false
    for (const move of moves.current) {
      move.playbackRate = -CLOSE_RATE
      move.play()
    }
    Promise.all(moves.current.map((move) => move.finished)).then(
      () => gone || onClosed(),
      () => {} // cancelled: it has left the page already
    )
    return () => {
      gone = true
    }
  }, [closing, onClosed])

  return (
    <div
      ref={tray}
      role={role}
      aria-labelledby={role ? words : undefined}
      inert={closing}
      data-slot="pill-toast"
      className={`${TRAY} ${className}`}
      onKeyDown={onKeyDown}
    >
      <div data-part="pill" className={PILL}>
        <span aria-hidden="true" data-part="icon" className="shrink-0 [&_svg]:size-4">
          {icon}
        </span>
        <div data-part="label" className="min-w-0">
          <div id={words} data-part="words" className="ps-2.5 text-balance break-words">
            {children}
          </div>
        </div>
      </div>
      <div data-part="answers" className="flex shrink-0 gap-1.5 ps-1.5">
        {buttons}
      </div>
    </div>
  )
}

export interface PillToastButtonProps {
  /** Its name for a screen reader and its tip, when it shows an icon. */
  label?: string
  /** `quiet`: clear glass, to leave. `strong`: the skin's main button, to do it. */
  variant: "quiet" | "strong"
  onClick: () => void
  ref?: Ref<HTMLButtonElement>
  /** An icon, or a word. */
  children: ReactNode
}

const BUTTON =
  "grid h-12 min-w-12 shrink-0 cursor-pointer place-items-center rounded-full outline-none [&_svg]:size-4 " +
  "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg " +
  "transition-[background-color,box-shadow] duration-(--sf-duration-fast) ease-sf"
const LOOK = {
  quiet:
    "text-fg [background:var(--sf-question-no-bg,var(--sf-surface-2))] [box-shadow:var(--sf-question-no-shadow,none)] " +
    "hover:[background:var(--sf-question-no-hover,var(--sf-surface-3))]",
  strong: "bg-fill text-on-fill hover:[background:var(--sf-fill-hover)] [box-shadow:var(--sf-fill-shadow,none)]",
} as const

/** A round button beside the pill; with a word in it, a longer one. */
export function PillToastButton({ label, variant, onClick, ref, children }: PillToastButtonProps) {
  return (
    <Button
      ref={ref}
      variant="unstyled"
      aria-label={label}
      title={label}
      className={`${BUTTON} ${LOOK[variant]} ${label ? "" : "px-5 text-sm"}`}
      onClick={onClick}
    >
      {children}
    </Button>
  )
}

"use client"

import { Button } from "@solonomous/solonomous-supr-ui/components/button"
import { TriangleAlert } from "lucide-react"
import { useEffect, useId, useRef, type ReactNode } from "react"

export interface GlassQuestionProps {
  title: string
  /** What happens, in one sentence. */
  children: ReactNode
  confirmLabel: string
  cancelLabel: string
  onConfirm: () => void
  onCancel: () => void
  /** An icon of `lucide-react`. Default a warning sign. */
  icon?: ReactNode
  /** `danger` when something is lost. */
  tone?: "danger" | "accent"
}

const PANE =
  "pointer-events-auto w-full max-w-sm border p-5 text-fg rounded-[var(--sf-glass-question-radius,var(--sf-radius-dialog))] " +
  "[background:var(--sf-glass-question-bg,var(--sf-overlay))] [border-color:var(--sf-glass-question-border,var(--sf-border))] " +
  "[box-shadow:var(--sf-glass-question-shadow,var(--sf-shadow-dialog))] " +
  "[-webkit-backdrop-filter:var(--sf-glass-question-backdrop,none)] [backdrop-filter:var(--sf-glass-question-backdrop,none)] " +
  "transition-[opacity,scale] duration-(--sf-duration-base) ease-sf starting:scale-95 starting:opacity-0 motion-reduce:transition-none"

/** A question on a pane of clear glass over the part it is about, which can be seen through it. */
export function GlassQuestion({ title, children, confirmLabel, cancelLabel, onConfirm, onCancel, icon, tone = "danger" }: GlassQuestionProps) {
  const id = useId()
  const pane = useRef<HTMLDivElement>(null)
  // on the safe answer, so that Enter never loses anything by accident
  useEffect(() => pane.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true }), [])
  return (
    <div className="absolute inset-0 z-20 [background:var(--sf-glass-question-veil,transparent)]">
      <div className="pointer-events-none sticky top-0 grid h-dvh max-h-full place-items-center p-5">
        <div ref={pane} role="alertdialog" aria-modal="true" aria-labelledby={`${id}-title`} aria-describedby={`${id}-text`} data-slot="glass-question" className={PANE}>
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={`grid size-10 shrink-0 place-items-center rounded-full [background:var(--sf-disc-bg,var(--sf-surface-2))] [box-shadow:var(--sf-disc-shadow,none)] [&_svg]:size-5 ${tone === "danger" ? "text-danger-text" : ""}`}
            >
              {icon ?? <TriangleAlert />}
            </span>
            <h2 id={`${id}-title`} className="text-lg leading-tight">
              {title}
            </h2>
          </div>
          <p id={`${id}-text`} className="mt-3 text-sm">
            {children}
          </p>
          <div className="mt-5 flex flex-wrap justify-end gap-2">
            <Button variant="outline" onClick={onCancel}>
              {cancelLabel}
            </Button>
            <Button variant={tone === "danger" ? "danger" : "primary"} onClick={onConfirm}>
              {confirmLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

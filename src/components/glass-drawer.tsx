"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from "react"
import { createPortal } from "react-dom"

export interface GlassDrawerProps {
  open: boolean
  /** Escape, or a press beside the drawer: close it, or ask first. */
  onRequestClose: () => void
  /** Name of the drawer for a screen reader. The content shows its own title and its own way to close. */
  label: string
  /** Where the typing starts. Default the drawer itself. */
  initialFocus?: RefObject<HTMLElement | null>
  /** Width classes. Default `w-[min(28rem,100vw)]`. */
  width?: string
  children: ReactNode
}

const SLIDE = { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" } as const

const PANEL =
  "absolute inset-y-0 end-0 overflow-hidden bg-bg text-fg outline-none sm:rounded-s-[var(--sf-glass-drawer-radius,var(--sf-radius-overlay))] " +
  "[box-shadow:var(--sf-glass-drawer-shadow,var(--sf-shadow-overlay))]"

/** Tab goes round inside the drawer. */
function keepTab(event: KeyboardEvent<HTMLElement>) {
  if (event.key !== "Tab" || event.defaultPrevented) return
  const root = event.currentTarget
  const stops = [...root.querySelectorAll<HTMLElement>("a[href], button, input, select, textarea, [tabindex]")].filter(
    (el) => el.tabIndex >= 0 && !el.matches(":disabled") && !el.closest("[inert]") && el.getClientRects().length > 0
  )
  const [first, last] = [stops[0], stops.at(-1)]
  if (!first || !last) return event.preventDefault()
  const at = document.activeElement
  if (event.shiftKey ? at === first || at === root : at === last) {
    event.preventDefault()
    ;(event.shiftKey ? last : first).focus()
  }
}

interface OpenDrawerProps extends GlassDrawerProps {
  onClosed: () => void
}

function OpenDrawer({ open, onRequestClose, onClosed, label, initialFocus, width = "w-[min(28rem,100vw)]", children }: OpenDrawerProps) {
  const layer = useRef<HTMLDivElement>(null)
  const veil = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const moves = useRef<Animation[]>([])

  // it slides in, and out again from where it is
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const all = [
      panel.current!.animate([{ transform: "translateX(100%)" }, { transform: "none" }], SLIDE),
      veil.current!.animate([{ opacity: 0 }, { opacity: 1 }], SLIDE),
    ]
    moves.current = all
    return () => {
      moves.current = []
      all.forEach((move) => move.cancel())
    }
  }, [])
  useLayoutEffect(() => {
    let current = true
    for (const move of moves.current) {
      if (!open || move.playState === "running") {
        move.playbackRate = open ? 1 : -1.4
        move.play()
      }
    }
    if (open) return
    Promise.all(moves.current.map((move) => move.finished)).then(
      () => current && onClosed(),
      () => {} // cancelled: it has left the page already
    )
    return () => {
      current = false
    }
  }, [open, onClosed])

  // while it is open the page behind can be neither used nor scrolled
  useEffect(() => {
    if (!open) return
    const before = document.activeElement
    const behind = [...document.body.children].filter((el): el is HTMLElement => el instanceof HTMLElement && el !== layer.current && !el.inert)
    behind.forEach((el) => (el.inert = true))
    const { style, clientWidth } = document.documentElement
    const old = { overflow: style.overflow, paddingRight: style.paddingRight }
    const bar = window.innerWidth - clientWidth
    style.overflow = "hidden"
    if (bar > 0) style.paddingRight = `${bar}px`
    ;(initialFocus?.current ?? panel.current)?.focus({ preventScroll: true })
    return () => {
      behind.forEach((el) => (el.inert = false))
      Object.assign(style, old)
      if (before instanceof HTMLElement && before.isConnected) before.focus({ preventScroll: true })
    }
  }, [open, initialFocus])

  useEffect(() => {
    if (!open) return
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return
      // a list or menu that was opened in the drawer stands beside it in the page, and closes by itself
      const at = event.target
      if (at instanceof Node && at !== document.body && !layer.current?.contains(at)) return
      event.preventDefault()
      onRequestClose()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open, onRequestClose])

  return (
    <div ref={layer} inert={!open} className="fixed inset-0 z-dialog print:hidden">
      <div ref={veil} aria-hidden="true" onClick={onRequestClose} className="absolute inset-0 [background:var(--sf-glass-drawer-veil,var(--wa-scrim))]" />
      <div ref={panel} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} onKeyDown={keepTab} data-slot="glass-drawer" className={`${PANEL} ${width}`}>
        <div className="h-full overflow-y-auto overscroll-contain">{children}</div>
      </div>
    </div>
  )
}

/** A panel that slides in from the right, its edge towards the page rounded. Each time it opens its content is new. */
export function GlassDrawer({ open, ...props }: GlassDrawerProps) {
  const [there, setThere] = useState(open)
  if (open && !there) setThere(true)
  const gone = useCallback(() => setThere(false), [])
  return there ? createPortal(<OpenDrawer open={open} onClosed={gone} {...props} />, document.body) : null
}

"use client"
/**
 * A side menu's scrolling: the link to the page you are on can be out of view in a long menu.
 */
import { useLayoutEffect, useRef, type RefObject } from "react"

/**
 * Scrolls `panel`, and nothing else, by the least that shows its link to the current page (as `scrollIntoView` with
 * `block: "nearest"`, which would scroll the page around the panel too). It moves no focus. A panel that is not drawn
 * has no height, so nothing happens there.
 */
function showCurrentLink(panel: HTMLElement): void {
  const link = panel.querySelector('[aria-current="page"]')
  if (!link) return
  const view = panel.getBoundingClientRect()
  const row = link.getBoundingClientRect()
  if (row.top < view.top) panel.scrollTop -= view.top - row.top
  else if (row.bottom > view.bottom) panel.scrollTop += row.bottom - view.bottom
}

/**
 * The ref for a menu panel's scrolling element. Another `category` starts at its top; then, when the panel is `open`,
 * on opening and on each new `page`, its link to the current page is brought into view if it is not.
 */
export function useMenuScroll<E extends HTMLElement>({
  category,
  page,
  open,
}: {
  category: string | undefined
  page: string
  open: boolean
}): RefObject<E | null> {
  const panel = useRef<E>(null)
  useLayoutEffect(() => {
    if (panel.current) panel.current.scrollTop = 0
  }, [category])
  useLayoutEffect(() => {
    if (open && panel.current) showCurrentLink(panel.current)
  }, [category, page, open])
  return panel
}

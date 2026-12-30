"use client"

/** Whether the side menu is wide, kept in this browser. `side-nav-boot.ts` applies it before the first paint. */
import { useSyncExternalStore } from "react"

import { SIDE_NAV_KEY } from "./side-nav-boot"

const listeners = new Set<() => void>()

export function setSideNav(open: boolean) {
  if (open) document.documentElement.dataset.sideNav = "open"
  else delete document.documentElement.dataset.sideNav
  try {
    localStorage.setItem(SIDE_NAV_KEY, open ? "open" : "closed")
  } catch {
    // private window: it holds until the page is loaded again
  }
  listeners.forEach((tell) => tell())
}

export const useSideNav = () =>
  useSyncExternalStore(
    (tell) => {
      listeners.add(tell)
      return () => listeners.delete(tell)
    },
    () => document.documentElement.dataset.sideNav === "open",
    () => false
  )

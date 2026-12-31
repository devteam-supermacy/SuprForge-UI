import type { ReactNode } from "react"

/** Shared helpers for the examples: Indian demo people (demo data) and layout bits for the variants sections. */
export const PEOPLE = [
  {
    id: "p1",
    name: "Ananya Rao",
    role: "HR Manager",
    email: "ananya.rao@suprworks.demo",
  },
  {
    id: "p2",
    name: "Rohan Mehta",
    role: "Engineering Lead",
    email: "rohan.mehta@suprworks.demo",
  },
  {
    id: "p3",
    name: "Priya Nair",
    role: "Product Designer",
    email: "priya.nair@suprworks.demo",
  },
  {
    id: "p4",
    name: "Vikram Singh",
    role: "Finance Analyst",
    email: "vikram.singh@suprworks.demo",
  },
  {
    id: "p5",
    name: "Kavya Iyer",
    role: "Intern",
    email: "kavya.iyer@suprworks.demo",
  },
] as const

/** A labelled group of variants or states in a detail page. */
export function Row({
  label,
  children,
  col = false,
}: {
  label: string
  children: ReactNode
  col?: boolean
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="text-fg-muted text-xs font-medium tracking-wide uppercase">
        {label}
      </div>
      <div
        className={
          col ? "flex flex-col gap-3" : "flex flex-wrap items-center gap-3"
        }
      >
        {children}
      </div>
    </div>
  )
}

export function Stack({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-8">{children}</div>
}

/**
 * A fixed-height frame that also contains fixed-position children, for full-screen compositions. It takes the full
 * width: its children are often absolutely placed and give it no width of their own.
 */
export function Frame({
  height = "h-80",
  children,
}: {
  height?: string
  children: ReactNode
}) {
  return (
    <div
      className={`relative w-full ${height} rounded-card border-border-subtle bg-bg transform-gpu overflow-hidden border`}
    >
      {children}
    </div>
  )
}

/**
 * A desktop-sized screen (800 × 512) drawn at a quarter of its size, for card previews of full-screen layouts. The
 * scale makes the inner box the containing block of fixed-position children, so they stay inside it.
 */
export function Thumb({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-card border-border-subtle bg-bg relative h-[128px] w-[200px] overflow-hidden border">
      <div className="absolute top-0 left-0 h-[512px] w-[800px] origin-top-left scale-25">
        {children}
      </div>
    </div>
  )
}

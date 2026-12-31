import type { ReactNode } from "react"

export type SoftGlyphName = "plane" | "video" | "phone"

export interface SoftGlyphProps {
  name: SoftGlyphName
  /** For layout only, such as its size. */
  className?: string
}

/** Planes of one colour at different strengths: the lighter ones face the light. */
const DRAWING: Record<SoftGlyphName, ReactNode> = {
  plane: (
    <>
      <path d="M8.3 21.2 5.6 14.6 23 3l-13 13.4z" opacity="0.62" />
      <path d="m8.3 21.2 1.7-4.8 2.6 1.3z" opacity="0.45" />
      <path d="M23 3 1 10.9l4.6 3.7z" />
      <path d="M23 3 10 16.4l6.2 3.1z" opacity="0.86" />
    </>
  ),
  video: (
    <>
      <path d="m16.6 10.6 4.9-3.2a.7.7 0 0 1 1.1.6v8a.7.7 0 0 1-1.1.6l-4.9-3.2z" opacity="0.66" />
      <rect x="1.4" y="5.6" width="14.4" height="12.8" rx="3.4" />
      <path d="M1.4 14.2h14.4V15a3.4 3.4 0 0 1-3.4 3.4H4.8A3.4 3.4 0 0 1 1.4 15z" className="fill-(--sf-fg-muted)" opacity="0.16" />
    </>
  ),
  phone: (
    <>
      <path d="M8.9 9.9a14 14 0 0 0 5.2 5.2l-1.7 3.6A18 18 0 0 1 5.3 11.6z" opacity="0.82" />
      <path d="M4.3 2.5h2.9a1.8 1.8 0 0 1 1.8 1.5l.6 3.1a1.8 1.8 0 0 1-.7 1.7L5.3 11.6A17 17 0 0 1 2.5 4.5a1.9 1.9 0 0 1 1.8-2z" />
      <path d="M21.5 19.7v-2.9a1.8 1.8 0 0 0-1.5-1.8l-3.1-.6a1.8 1.8 0 0 0-1.7.7l-2.8 3.6a17 17 0 0 0 7.1 2.8 1.9 1.9 0 0 0 2-1.8z" />
    </>
  ),
}

/** A small solid drawing with light and shade, in the colour of the words around it. */
export function SoftGlyph({ name, className = "size-7" }: SoftGlyphProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-current ${className}`}>
      {DRAWING[name]}
    </svg>
  )
}

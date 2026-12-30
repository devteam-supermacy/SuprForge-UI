import { Avatar, cn, type AvatarProps } from "@solonomous/solonomous-supr-ui"

export interface FaceKeyProps extends Pick<AvatarProps, "name" | "src" | "initials" | "size" | "decorative"> {
  /** For layout only. */
  className?: string
}

/** The kit's quiet `Avatar` on a round ground that a skin can light and lift. Without the tokens it is the quiet `Avatar`. */
export function FaceKey({ className, ...avatar }: FaceKeyProps) {
  return (
    <span
      data-slot="face-key"
      className={cn(
        "inline-flex shrink-0 rounded-full bg-[var(--sf-face-key-bg,var(--sf-surface-2))] [box-shadow:var(--sf-face-key-shadow,none)]",
        "[--face-key-fg:var(--sf-face-key-fg,var(--sf-fg-muted))]",
        className
      )}
    >
      {/* the ground shows through the avatar; its letters take the colour that belongs to the ground */}
      <span className="inline-flex [--sf-fg-muted:var(--face-key-fg)] [--sf-surface-2:transparent]">
        <Avatar {...avatar} tone="neutral" />
      </span>
    </span>
  )
}

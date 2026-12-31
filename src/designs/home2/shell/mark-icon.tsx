import Image from "next/image"

/** The SuprForge mark, `size` px high. */
export function MarkIcon({
  size,
  className = "",
}: {
  size: number
  className?: string
}) {
  return (
    <Image
      src="/brand/mark.svg"
      alt=""
      aria-hidden="true"
      width={Math.round(size * 1.3)}
      height={size}
      unoptimized
      className={`shrink-0 ${className}`}
    />
  )
}

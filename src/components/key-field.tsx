"use client"

import { IconButton, Input, cn, type InputProps } from "@solonomous/solonomous-supr-ui"
import { Eye, EyeOff } from "lucide-react"
import { useId, useState, type ReactNode } from "react"

export interface KeyFieldProps extends Pick<InputProps, "name" | "value" | "onBlur" | "autoComplete" | "disabled"> {
  /** Name of the field; it also stands in the empty field. */
  label: string
  /** A `lucide-react` icon at its start. */
  icon: ReactNode
  /** `password` hides what is typed and has a button to show it. */
  type?: "text" | "email" | "password"
  onValueChange: (value: string) => void
  /** Shown under the field, and marks it. */
  error?: string
  /** For layout only. */
  className?: string
}

/** A raised pill to type in, with a sign at its start: for a short form of one or two fields. */
export function KeyField({ label, icon, type = "text", onValueChange, error, className, ...input }: KeyFieldProps) {
  const errorId = useId()
  const [shown, setShown] = useState(false)
  const secret = type === "password"
  return (
    <div data-slot="key-field" className={cn("flex flex-col gap-1.5", className)}>
      <div
        className={cn(
          "rounded-pill flex min-h-[var(--sf-key-field-h,3.25rem)] items-center gap-3 ps-5 pe-2",
          "bg-[var(--sf-key-field-bg,var(--sf-search-bg,var(--sf-field-fill,var(--sf-surface))))] [box-shadow:var(--sf-key-field-shadow,var(--sf-search-shadow,var(--sf-shadow-2)))]",
          "has-[input:focus-visible]:outline-ring has-[input:focus-visible]:outline-2",
          error && "outline-danger outline-1"
        )}
      >
        <span aria-hidden="true" className="text-fg inline-flex shrink-0 [&_svg]:size-5">
          {icon}
        </span>
        <Input
          {...input}
          type={secret && shown ? "text" : type}
          variant="bare"
          aria-label={label}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          aria-required
          placeholder={label}
          autoCapitalize="none"
          spellCheck={false}
          onChange={(e) => onValueChange(e.target.value)}
          className="min-w-0 flex-1 self-stretch"
        />
        {secret ? (
          <IconButton label={shown ? "Hide password" : "Show password"} shape="pill" aria-pressed={shown} onClick={() => setShown(!shown)}>
            {shown ? <Eye aria-hidden /> : <EyeOff aria-hidden />}
          </IconButton>
        ) : null}
      </div>
      {error ? (
        <p id={errorId} role="alert" className="text-danger-text ps-5 text-xs">
          {error}
        </p>
      ) : null}
    </div>
  )
}

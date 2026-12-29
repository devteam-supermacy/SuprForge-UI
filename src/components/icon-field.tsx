"use client"

import { FormField } from "@solonomous/solonomous-supr-ui/compositions/form-field"
import { Input } from "@solonomous/solonomous-supr-ui/components/input"
import type { ReactNode } from "react"

import { IconPill } from "./icon-pill"

export interface IconFieldProps {
  label: string
  /** An icon of `lucide-react`, on the round light in front. */
  icon: ReactNode
  value: string
  onValueChange: (value: string) => void
  onBlur?: () => void
  name?: string
  type?: "text" | "email" | "tel" | "url"
  placeholder?: string
  autoComplete?: string
  maxLength?: number
  hint?: string
  error?: string
  required?: boolean
  disabled?: boolean
  /** For layout only. */
  className?: string
}

/** A field of a form in a pill of glass, with its label, hint and error. */
export function IconField({ label, icon, value, onValueChange, hint, error, required, className, type = "text", ...input }: IconFieldProps) {
  return (
    <FormField label={label} hint={error ? undefined : hint} error={error} required={required} className={className}>
      {({ labelId, ...field }) => (
        <IconPill icon={icon}>
          <Input {...input} {...field} variant="bare" type={type} aria-labelledby={labelId} value={value} onChange={(e) => onValueChange(e.target.value)} />
        </IconPill>
      )}
    </FormField>
  )
}

"use client"
import { ThemeToggle } from "@solonomous/solonomous-supr-ui"

import { APPEARANCE } from "@/designs/home1/shell/appearance"
import { Row, Stack } from "../../demo"

export function Preview() {
  return <ThemeToggle options={APPEARANCE} />
}

export function Variants() {
  return (
    <Stack>
      <Row label="Variants (each switches the whole gallery between light and dark)">
        {(["ghost", "outline", "surface"] as const).map((v) => (
          <ThemeToggle
            key={v}
            options={APPEARANCE}
            variant={v}
            label={`Toggle theme (${v})`}
          />
        ))}
      </Row>
      <Row label="Shapes and sizes">
        <ThemeToggle
          options={APPEARANCE}
          shape="pill"
          label="Toggle theme (pill)"
        />
        <ThemeToggle
          options={APPEARANCE}
          size="xl"
          label="Toggle theme (large)"
        />
        <ThemeToggle
          options={APPEARANCE}
          icon="state"
          label="Toggle theme (state icon)"
        />
      </Row>
    </Stack>
  )
}

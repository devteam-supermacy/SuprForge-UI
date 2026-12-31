import Link from "next/link"
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@solonomous/solonomous-supr-ui"

import type { KitKind, KitUnit } from "./data"
import type { GalleryExample } from "./types"

/** The index card of one kit unit: name, small live preview (or the placeholder), version and the first line of What. */
export function UnitCard({
  kind,
  unit,
  example,
}: {
  kind: KitKind
  unit: KitUnit
  example: GalleryExample | undefined
}) {
  const href = `/${kind}/${unit.name}`
  const Preview = example?.Preview
  return (
    <Card
      variant="surface"
      padding="none"
      linked
      data-testid="gallery-card"
      data-kind={kind}
      data-unit={unit.name}
    >
      <CardHeader>
        <CardTitle href={href} linkRender={<Link href={href} />}>
          {unit.name}
        </CardTitle>
        <CardDescription>
          {unit.whatFirstLine || "No record yet."}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div
          className="rounded-surface bg-surface-2 flex min-h-24 items-center justify-center overflow-hidden p-3"
          inert
        >
          {Preview ? (
            // A grid item sizes to its content but never past the box, so a wide preview narrows instead of being
            // clipped on both sides.
            <div className="grid w-full min-w-0 items-center justify-items-center-safe">
              <Preview />
            </div>
          ) : (
            <span data-testid="no-preview" className="text-fg-muted text-sm">
              No live preview yet
            </span>
          )}
        </div>
        <div>
          <Badge tone="muted" size="md">
            {unit.version ? `v${unit.version}` : "no version"}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}

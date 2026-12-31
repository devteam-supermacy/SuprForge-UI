import { PageHeader, Panel, cardClass } from "@solonomous/solonomous-supr-ui"

import type { KitKind, KitUnit } from "./data"
import { componentExamples, compositionExamples } from "@/gallery/examples"
import { InlineText } from "./inline-text"

/** One part of the kit in all its forms and states. */
export function UnitDetail({ kind, unit }: { kind: KitKind; unit: KitUnit }) {
  const example = (
    kind === "components" ? componentExamples : compositionExamples
  )[unit.name]
  const Live = example?.Variants ?? example?.Preview
  return (
    <div className="flex max-w-5xl flex-col gap-6">
      <PageHeader
        title={unit.name}
        breadcrumbs={[
          {
            label: kind === "components" ? "Components" : "Compositions",
            href: `/${kind}`,
          },
          { label: unit.name },
        ]}
      />
      {unit.what ? (
        <Panel title="What it is">
          <p className="text-sm">
            <InlineText text={unit.what.replace(/\s*\n\s*/g, " ")} />
          </p>
        </Panel>
      ) : null}
      <div className={`${cardClass()} p-6`}>
        {Live ? (
          <Live />
        ) : (
          <p className="text-fg-muted text-sm">
            It has no example of its own: it is part of others.
          </p>
        )}
      </div>
    </div>
  )
}

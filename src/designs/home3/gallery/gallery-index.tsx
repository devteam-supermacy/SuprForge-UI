import { PageHeader } from "@solonomous/solonomous-supr-ui"

import { kitUnits, type KitKind } from "./data"
import { componentExamples, compositionExamples } from "@/gallery/examples"
import { UnitCard } from "./unit-card"

const TEXT = {
  components: {
    title: "Components",
    description:
      "The single parts: buttons, fields, tables, pop-ups. Open one to see all its forms and states.",
    examples: componentExamples,
  },
  compositions: {
    title: "Compositions",
    description:
      "Bigger parts put together from the components. Open one to see all its forms and states.",
    examples: compositionExamples,
  },
}

/** Every part of the kit with a live preview. It reads the kit's folder, so none can be forgotten. */
export function GalleryIndex({ kind }: { kind: KitKind }) {
  const { title, description, examples } = TEXT[kind]
  const units = kitUnits(kind)
  return (
    <>
      <PageHeader
        title={`${title} (${units.length})`}
        description={description}
      />
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {units.map((unit) => (
          <UnitCard
            key={unit.name}
            kind={kind}
            unit={unit}
            example={examples[unit.name]}
          />
        ))}
      </div>
    </>
  )
}

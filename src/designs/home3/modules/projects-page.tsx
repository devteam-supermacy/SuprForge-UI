"use client"
import { Button, EmptyState } from "@solonomous/solonomous-supr-ui"
import { useState } from "react"

import { PROJECTS } from "@/designs/home3/data/example-data"
import { FIGURES } from "@/designs/home3/data/figures"

import { MainButton, PageTop, SectionTop } from "./page-top"
import { ProjectCard, STATUS_CHIPS } from "./work-cards"

export function ProjectsPage() {
  const [text, setText] = useState("")
  const [status, setStatus] = useState("all")
  const shown = PROJECTS.filter(
    (p) =>
      p.name.toLowerCase().includes(text.toLowerCase()) &&
      (status === "all" || p.status === status)
  )
  const clear = () => {
    setText("")
    setStatus("all")
  }
  return (
    <div className="flex flex-col gap-9">
      <PageTop
        title="Projects"
        description="Every project and how far it is."
        action={<MainButton>New project</MainButton>}
        figures={FIGURES.projects}
      />
      <section aria-label="All projects" className="flex flex-col gap-5">
        <SectionTop
          title="All projects"
          count={shown.length}
          unit="projects"
          search={{ value: text, onChange: setText, label: "Search projects" }}
          chips={{ label: "Status", value: status, onChange: setStatus, items: STATUS_CHIPS }}
        />
        {shown.length === 0 ? (
          <EmptyState
            title="No project found"
            description="Try another word or status."
            action={<Button variant="outline" onClick={clear}>Clear</Button>}
          />
        ) : (
          <div className="grid gap-1.5 md:grid-cols-2 xl:grid-cols-3">
            {shown.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

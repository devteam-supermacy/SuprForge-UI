"use client"
import {
  Avatar,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  FilterToolbar,
  PageHeader,
  Progress,
  StatusBadge,
} from "@solonomous/solonomous-supr-ui"
import { useState } from "react"

import { PROJECTS } from "@/designs/home2/data/example-data"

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
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Projects"
        description="Every project and how far it is."
        actions={<Button>New project</Button>}
      />
      <FilterToolbar
        search={{ value: text, onChange: setText, label: "Search projects", placeholder: "Search projects" }}
        filters={[
          {
            id: "status",
            label: "Status",
            value: status,
            allLabel: "Any status",
            options: ["active", "pending", "completed", "archived"].map((value) => ({
              value,
              label: value[0]!.toUpperCase() + value.slice(1),
            })),
            onChange: setStatus,
          },
        ]}
        canClear={text !== "" || status !== "all"}
        onClear={clear}
      />
      {shown.length === 0 ? (
        <EmptyState
          title="No project found"
          description="Try another word or status."
          action={<Button variant="outline" onClick={clear}>Clear</Button>}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {shown.map((p) => (
            <Card key={p.id}>
              <CardHeader>
                <CardTitle>{p.name}</CardTitle>
                <CardDescription>{p.about}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <Progress value={p.done} label={`${p.done}% done`} />
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-2">
                    <Avatar name={p.owner} size="sm" decorative />
                    {p.owner}
                  </span>
                  <StatusBadge status={p.status} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

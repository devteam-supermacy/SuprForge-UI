"use client"

/* The ask bar of the frame: it stays at the bottom of the window on every page. */
import { Button, IconButton } from "@solonomous/solonomous-supr-ui"
import { CircleQuestionMark, LayoutGrid, Plus, Star } from "lucide-react"
import { useState } from "react"

import { toast } from "@/designs/home1/components/message-toast"
import { AskBar } from "@/designs/home1/components/ask-bar"
import { QUESTIONS } from "@/designs/home1/data/accounting"

const example = () => toast("This is example data")

export function AskDock() {
  const [question, setQuestion] = useState("")
  return (
    <AskBar
      className="fixed inset-x-4 bottom-5 z-20 mx-auto max-w-[561px]"
      label="Ask"
      placeholder="Ask anything or search"
      value={question}
      onValueChange={setQuestion}
      onSubmit={() => {
        example()
        setQuestion("")
      }}
      icon={<Star aria-hidden className="fill-current" />}
      suggestions={QUESTIONS.map((q) => (
        <Button key={q} variant="chip" size="xs" shrink className="max-w-full" onClick={() => setQuestion(q)}>
          <span className="truncate">{q}</span>
          <Plus aria-hidden />
        </Button>
      ))}
      actions={
        <>
          <IconButton label="Help" variant="outline" size="lg" shape="pill" onClick={example}>
            <CircleQuestionMark aria-hidden />
          </IconButton>
          <IconButton label="All tools" variant="outline" size="lg" shape="pill" onClick={example}>
            <LayoutGrid aria-hidden className="fill-current" />
          </IconButton>
        </>
      }
    />
  )
}

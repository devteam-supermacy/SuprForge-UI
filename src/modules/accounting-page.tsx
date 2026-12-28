"use client"
import {
  Button,
  IconButton,
  PageHeader,
} from "@solonomous/solonomous-supr-ui"
import { BarChart } from "@solonomous/solonomous-supr-ui/components/charts"
import { Info } from "lucide-react"

import { BarLineChart } from "@/components/bar-line-chart"
import { RangeChart } from "@/components/range-chart"
import {
  BUDGET,
  BUDGET_SCALE,
  EXPENSES,
  EXPENSE_KINDS,
  INCOME,
  INCOME_SCALE,
  INSIGHTS,
  SALES,
  SALES_SCALE,
  thousands,
  type Period,
} from "@/data/accounting"

import { InsightCard, Key, Legend, Note, PeriodCard, Team, useNote } from "./dash-cards"
import { example, Figures } from "./workspace-parts"

function IncomeChart({ period }: { period: Period }) {
  const note = useNote()
  const data = INCOME[period]
  return (
    <div ref={note.chart}>
      <BarLineChart
        label="Income as bars and new profit as a line, in thousands of dollars"
        bars={{ name: "Income", data: data.bars }}
        line={{ name: "New profit", data: data.line }}
        labels={data.labels}
        ticks={data.ticks}
        scale={INCOME_SCALE}
        highlight={data.highlight}
        formatValue={thousands}
        height={140}
        note={note.open ? { ...data.highlight, content: <Note {...data.note} onClose={note.close} /> } : undefined}
      />
    </div>
  )
}

function BudgetChart({ period }: { period: Period }) {
  const note = useNote()
  const data = BUDGET[period]
  return (
    <div ref={note.chart}>
      <RangeChart
        label="Forecast and sales, in thousands of dollars"
        high={{ name: "Forecast", data: data.forecast }}
        low={{ name: "Sales", data: data.sales }}
        labels={data.labels}
        scale={BUDGET_SCALE}
        formatValue={thousands}
        height={116}
        note={
          note.open
            ? { from: 16, to: 31, place: "top", content: <Note figure={data.change} text="Website update boosted sales" onClose={note.close} /> }
            : undefined
        }
      />
    </div>
  )
}

function SalesChart({ period }: { period: Period }) {
  const note = useNote()
  const data = SALES[period]
  return (
    <div ref={note.chart}>
      <RangeChart
        variant="stems"
        label="Forecast and sales, in thousands of dollars"
        high={{ name: "Forecast", data: data.forecast }}
        low={{ name: "Sales", data: data.sales }}
        labels={data.labels}
        scale={SALES_SCALE}
        formatValue={thousands}
        height={116}
        note={
          note.open
            ? { from: 14, to: 33, content: <Note figure={data.change} text="higher than forecast" onClose={note.close} /> }
            : undefined
        }
      />
    </div>
  )
}

const EXPENSE_TONES = [5, 2, 1, 3] as const

export function AccountingPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        title="Accounting"
        actions={
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <Figures
              items={[
                { value: "12", label: "Paid", change: 4 },
                { value: "5", label: "Waiting" },
                { value: "2", label: "Late", change: -1 },
              ]}
            />
            <Button size="lg" className="gap-4 ps-1.5 pe-6" onClick={example}>
              <Team />
              Share
            </Button>
          </div>
        }
      />
      <div className="mt-7 grid gap-2 xl:grid-cols-[minmax(0,2.6fr)_minmax(0,1fr)]">
        <PeriodCard
          wide
          title="Half-year income"
          className="lg:min-h-[400px]"
          head={(p) => ({ figure: INCOME[p].total, label: "Income" })}
          legend={
            <Legend>
              <Key mark="bg-(--sf-chart-2)">Income</Key>
              <Key mark="bg-(--sf-chart-3)">New Profit</Key>
              <Key mark="bg-(--sf-chart-5)">COGS</Key>
              <Key mark="bg-bg ring-border-strong ring-1">Expenses</Key>
            </Legend>
          }
        >
          {(p) => <IncomeChart period={p} />}
        </PeriodCard>
        <InsightCard
          name="Income"
          tone="meadow"
          formatValue={thousands}
          insights={INSIGHTS.map(({ from, to, when, ...insight }) => ({
            ...insight,
            from: { figure: `$${thousands(from)}`, when: `Before ${when}` },
            to: { figure: `$${thousands(to)}`, when: `After ${when}` },
          }))}
          action={
            <IconButton label="About this insight" variant="ghost" size="lg" shape="pill" onClick={example}>
              <Info aria-hidden />
            </IconButton>
          }
        />
      </div>
      <div className="mt-2 grid gap-2 xl:grid-cols-3">
        <PeriodCard
          title="Project budget forecast"
          className="lg:min-h-[370px]"
          head={(p) => ({ figure: BUDGET[p].total, label: "Budgeted forecast" })}
          legend={
            <Legend className="sm:justify-end">
              <Key mark="bg-(--sf-chart-5)">Sales</Key>
              <Key mark="bg-(--sf-chart-1)">Forecast</Key>
            </Legend>
          }
        >
          {(p) => <BudgetChart period={p} />}
        </PeriodCard>
        <PeriodCard
          title="Monthly expenses"
          className="lg:min-h-[370px]"
          head={(p) => ({ figure: EXPENSES[p].total, label: "Expenses" })}
          legend={
            <Legend className="sm:justify-end">
              <Key mark="bg-(--sf-chart-5)">Meals</Key>
              <Key mark="bg-(--sf-chart-2)">Rent &amp; Mortgage</Key>
              <Key mark="bg-(--sf-chart-1)">Automotive</Key>
              <Key mark="bg-(--sf-chart-3)">Others</Key>
            </Legend>
          }
        >
          {(p) => (
            <BarChart
              label="Expenses by kind, in thousands of dollars"
              layout="single"
              legend={false}
              labels={EXPENSE_KINDS}
              series={EXPENSE_KINDS.map((name, i) => ({
                name,
                tone: EXPENSE_TONES[i],
                data: EXPENSES[p].values.map((v, j) => (j === i ? v : null)),
              }))}
              formatValue={thousands}
              height={138}
            />
          )}
        </PeriodCard>
        <PeriodCard
          title="Sales forecast"
          className="lg:min-h-[370px]"
          head={(p) => ({ figure: SALES[p].total, label: "Sales" })}
          legend={
            <Legend className="sm:justify-end">
              <Key mark="bg-(--sf-chart-5)">Sales</Key>
              <Key mark="bg-(--sf-chart-1)">Forecast</Key>
            </Legend>
          }
        >
          {(p) => <SalesChart period={p} />}
        </PeriodCard>
      </div>
    </div>
  )
}

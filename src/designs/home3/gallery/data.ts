/** Reads the kit's folders and each part's record, so that a part added later shows by itself. Server only. */
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"

export type ChangelogEntry = { version: string; date: string; text: string }
export type UnitRecord = {
  what: string
  whatFirstLine: string
  version: string | null
  changelog: ChangelogEntry[]
}
export type KitKind = "components" | "compositions"
export type KitUnit = UnitRecord & { name: string; hasRecord: boolean }

/** Reads the `## What` text, the current version (the newest Changelog entry) and the Changelog of a unit record. */
export function parseUnitMd(text: string): UnitRecord {
  const lines = text.replace(/\r\n/g, "\n").split("\n")
  const sections: Record<string, string[]> = {}
  let current: string | null = null
  let inFront = false
  lines.forEach((line, i) => {
    if (i === 0 && line.trim() === "---") {
      inFront = true
      return
    }
    if (inFront) {
      if (line.trim() === "---") inFront = false
      return
    }
    const h = /^##\s+(.*?)\s*$/.exec(line)
    if (h) {
      current = h[1]!.toLowerCase()
      sections[current] = []
    } else if (current) sections[current]!.push(line)
  })
  const what = (sections["what"] ?? []).join("\n").trim()
  const changelog: ChangelogEntry[] = []
  for (const line of sections["changelog"] ?? []) {
    const m = /^-\s+(\d+\.\d+\.\d+)\s+\((\d{4}-\d{2}-\d{2})\)\s*(.*)$/.exec(
      line
    )
    if (m) changelog.push({ version: m[1]!, date: m[2]!, text: m[3]!.trim() })
    else if (/^\s+\S/.test(line) && changelog.length > 0) {
      const last = changelog[changelog.length - 1]!
      last.text = `${last.text} ${line.trim()}`
    }
  }
  return {
    what,
    whatFirstLine: what.split("\n")[0] ?? "",
    version: changelog[0]?.version ?? null,
    changelog,
  }
}

/** The repository root: the nearest folder above `from` that holds pnpm-workspace.yaml. */
export function findRepoRoot(from: string = process.cwd()): string {
  let dir = from
  for (;;) {
    if (existsSync(join(dir, "pnpm-workspace.yaml"))) return dir
    const up = dirname(dir)
    if (up === dir) throw new Error(`No pnpm-workspace.yaml above ${from}`)
    dir = up
  }
}

const kitDir = (kind: KitKind, root: string) =>
  join(root, "packages", "solonomous-supr-ui", "src", kind)

function readUnit(kind: KitKind, name: string, root: string): KitUnit {
  const record = join(kitDir(kind, root), `${name}.unit.md`)
  if (!existsSync(record)) {
    return {
      name,
      hasRecord: false,
      version: null,
      what: "",
      whatFirstLine: "",
      changelog: [],
    }
  }
  return { name, hasRecord: true, ...parseUnitMd(readFileSync(record, "utf8")) }
}

/** Every `*.tsx` file in the kit folder, with its record, sorted by name. */
export function kitUnits(
  kind: KitKind,
  root: string = findRepoRoot()
): KitUnit[] {
  return readdirSync(kitDir(kind, root))
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => f.slice(0, -4))
    .sort()
    .map((name) => readUnit(kind, name, root))
}

/** One unit by name; null when the name is not a file of that folder (also for a path-like name). */
export function kitUnit(
  kind: KitKind,
  name: string,
  root: string = findRepoRoot()
): KitUnit | null {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(name)) return null
  if (!existsSync(join(kitDir(kind, root), `${name}.tsx`))) return null
  return readUnit(kind, name, root)
}


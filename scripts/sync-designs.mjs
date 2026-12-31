/**
 * `pnpm sync:designs [home1 …]`: copies the designs from their branches into this one. Only on the branch `showcase`.
 * It reads what is committed on a branch, not what is only saved. Do not edit the copies: the next run writes them again.
 */
import { execFileSync } from "node:child_process"
import { mkdirSync, rmSync, writeFileSync } from "node:fs"
import { dirname } from "node:path"

const DESIGNS = ["home1", "home2", "home3"]
/** Whose copy counts where two branches have the same file: its gallery examples and its version of a shared skin. */
const FIRST = "home1"
/** The frame each design uses, and the places in it where the switch goes. */
const FRAMES = {
  home1: "src/shell/workspace-shell.tsx",
  home2: "src/shell/top-bar-shell.tsx",
  home3: "src/shell/workspace-shell.tsx",
}
const USER_MENU = '{ label: "Settings", onSelect'
const LOOKS = "const looks = ["
const IMPORT = 'import { APPEARANCE } from "./appearance"'
const SKINS = "packages/solonomous-supr-ui/theme-engine/definitions/"

const git = (...args) => execFileSync("git", args, { maxBuffer: 1 << 28 })
const exists = (ref) => {
  try {
    git("rev-parse", "--verify", "--quiet", `${ref}^{commit}`)
    return true
  } catch {
    return false
  }
}
/** The contents of many files with one call of git: a call for each takes long. */
const read = (ref, files) => {
  const out = execFileSync("git", ["cat-file", "--batch"], {
    input: files.map((file) => `${ref}:${file}\n`).join(""),
    maxBuffer: 1 << 28,
  })
  let at = 0
  return files.map((file) => {
    const end = out.indexOf(10, at)
    const size = Number(/ blob (\d+)$/.exec(out.toString("utf8", at, end))?.[1])
    if (Number.isNaN(size)) throw new Error(`${ref}:${file} cannot be read`)
    at = end + 1 + size + 1
    return out.subarray(end + 1, end + 1 + size)
  })
}
const put = (path, data) => {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, data)
}
const swap = (text, from, to, path) => {
  if (!text.includes(from)) throw new Error(`${path}: "${from}" is not there; correct scripts/sync-designs.mjs`)
  return text.replace(from, to)
}

/** Imports of the app now point into the folder of the design; the gallery examples are shared. */
const move = (text, id) =>
  text
    .replaceAll(/(["'])@\/gallery\/examples/g, "$1@@gallery-examples")
    .replaceAll(/(["'])@\//g, `$1@/designs/${id}/`)
    .replaceAll("@@gallery-examples", "@/gallery/examples")

const asked = process.argv.slice(2)
const wanted = asked.length ? asked : DESIGNS
for (const id of wanted) if (!DESIGNS.includes(id)) throw new Error(`no design "${id}"`)

for (const id of wanted) {
  const ref = exists(id) ? id : `origin/${id}`
  const files = git("ls-tree", "-r", "-z", "--name-only", ref, "src", "public", SKINS).toString().split("\0").filter(Boolean)
  rmSync(`src/designs/${id}`, { recursive: true, force: true })
  if (id === FIRST) rmSync("src/gallery", { recursive: true, force: true })
  let menu = false
  const contents = read(ref, files)
  for (const [i, file] of files.entries()) {
    const data = contents[i]
    if (file.startsWith("public/")) {
      put(file, data)
      continue
    }
    if (file.startsWith(SKINS)) {
      // SuprForge's own skin belongs to the kit
      if (file.endsWith("/webally-glass.ts")) continue
      if (id === FIRST || !has(firstRef(), file)) put(file, data)
      continue
    }
    if (file.startsWith("src/app/")) continue // the routes of this branch choose the design
    const gallery = file.startsWith("src/gallery/")
    if (gallery && id === FIRST) put(file, move(data.toString(), id))
    if (file.startsWith("src/gallery/examples/")) continue

    const target = `src/designs/${id}/${file.slice(4)}`
    let text = move(data.toString(), id)
    if (gallery) text = text.replaceAll('"./examples"', '"@/gallery/examples"')
    if (file === "src/shell/appearance.ts") text = swap(text, '"suprforge-ui.skin"', `"suprforge-ui.${id}.skin"`, file)
    if (file.startsWith("src/shell/") && text.includes(USER_MENU)) {
      const items = `...designItems("${id}"), { separator: true as const }, `
      text = swap(text, USER_MENU, items + USER_MENU, file)
      // the side menu of the third design has a menu of its own for the look
      if (text.includes(LOOKS)) text = swap(text, LOOKS, LOOKS + items, file)
      text = swap(text, IMPORT, `import { designItems } from "@/designs/switch"\n\n${IMPORT}`, file)
      if (file === FRAMES[id]) menu = true
    }
    // the kit's table logs a key warning: the copies take the one of src/designs/data-table.tsx
    if (/<DataTable[<\s]/.test(text)) {
      text = swap(text, "  DataTable,\n", "", file)
      text = swap(text, `} from "@solonomous/solonomous-supr-ui"\n`, `} from "@solonomous/solonomous-supr-ui"\n\nimport { DataTable } from "@/designs/data-table"\n`, file)
    }
    put(target, text)
  }
  if (!menu) throw new Error(`${id}: no user menu found for the switch; correct scripts/sync-designs.mjs`)
  console.log(`${id}: ${git("log", "-1", "--format=%h %s", ref).toString().trim()}`)
}

function firstRef() {
  return exists(FIRST) ? FIRST : `origin/${FIRST}`
}
function has(ref, file) {
  return git("ls-tree", "--name-only", ref, file).length > 0
}

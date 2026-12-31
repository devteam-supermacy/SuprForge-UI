/**
 * LIME WORKSPACE: a silver desk with white cards on it, thin large type, black pills and one lime highlight.
 *
 * - Grounds: the page is a silver gradient, light at the top left. Cards are plain white, without a line or a shadow.
 * - Colours: black acts (main button, the open page of the rail, the schedule). Lime marks the one thing that comes next:
 *   one card of a row, the time bar, the insight, the call-to-action. Lime is never text on a light ground.
 * - Shapes: buttons and switches are soft squares (14 px), fields and badges are pills, large cards have 24 px corners. A
 *   card's buttons lie in a cut of its corner (`NotchCard`), on the ground of the page.
 * - Gloss: only what is pressed or chosen is a glossy key, lit from above with a shadow under it: the main button (a pill at
 *   the head of a page), the open page of the rail, the chosen tab. Black in light, silver in dark. The quiet (outlined) buttons are the
 *   same key turned over: white in light, black in dark. Everything else is flat.
 * - Type: Urbanist, titles and figures large and light (400), never bold.
 * - Depth: none on cards. Only what floats has a shadow (menus, dialogs), and the glossy keys.
 * - Tables: a soft panel with a grey bar as its head, thin lines, a status as a coloured word, the open page in lime.
 * - Dark: a black page with a soft grey light, charcoal cards, lighter ones for the work to do. What is black in light is
 *   white here: the main button, the open page of the rail, the schedule, the ask bar and the dark panel. Lime stays lime.
 *
 * Needs the font Urbanist as `--font-urbanist` (next/font, src/app/layout.tsx).
 */
import type { Material, Value } from "../material.ts"
import { defineSkin, readable, type Skin } from "../skin.ts"

// ── 1. Colours ──────────────────────────────────────────────────────────────────────────────────────────────────────
type Palette = Record<keyof typeof LIGHT, string>

const LIGHT = {
  page: "#DADADA", // behind everything
  pageQuiet: "#E4E4E4",
  card: "#FFFFFF", // cards, tables, fields
  cardQuiet: "#F2F2F2", // a tile on a card, hover
  cardStrong: "#E6E6E6",
  popup: "rgba(255, 255, 255, 0.94)", // menus, pop-ups, dialogs
  text: "#111111",
  textQuiet: "#6A6A6A",
  textFaint: "#767676", // placeholders
  line: "rgba(17, 17, 17, 0.09)",
  lineStrong: "rgba(17, 17, 17, 0.2)",
  controlLine: "#8A8A8A", // edge of an unchecked box, track of a switch
  accent: "#050505", // the main colour: main button, selected item
  accentHover: "#2B2B2B",
  accentSoft: "#E6FBCB", // a light tint of the main colour
  accentText: "#111111", // links
  onAccent: "#FFFFFF", // words on the main colour
  key: "linear-gradient(180deg, #3A3A3A 0%, #1B1B1B 45%, #050505 100%)", // the glossy key: main button, chosen tab, chip and rail entry
  keyHover: "linear-gradient(180deg, #484848 0%, #262626 45%, #0E0E0E 100%)",
  onKey: "#FFFFFF",
  ground: "linear-gradient(135deg, #EDEDED 0%, #DCDCDC 38%, #CFCFCF 72%, #DEDEDE 100%)", // the page, seen from the frame
  highlight: "#B4FC5F", // the lime: call-to-action, selected menu entry
  highlightHover: "#A6F448",
  onHighlight: "#0A0A0A",
  glow: "transparent", // the light behind the glass
  glowQuiet: "transparent",
  wellGlow: "transparent",
  control: "rgba(255, 255, 255, 0.55)", // glass: outlined buttons, the round ones of the top bar
  field: "#FFFFFF",
  success: "#4D7C0F",
  successSoft: "#DDF9B9",
  warning: "#B45309",
  warningSoft: "#FDF1DC",
  danger: "#B91C1C",
  dangerSoft: "#FCE9E9",
  info: "#1D4ED8",
  infoSoft: "#E8EEFD",
  onStatus: "#FFFFFF",
  // charts: neighbours must differ clearly
  chart1: "#111111",
  chart2: "#B4FC5F",
  chart3: "#BBBBBB",
  chart4: "#4D7C0F",
  chart5: "#DEDEDE",
  chart6: "#5E5E5E",
}

const DARK: Palette = {
  page: "#000000",
  pageQuiet: "#0C0C0C",
  card: "#202020",
  cardQuiet: "#2B2B2B",
  cardStrong: "#383838",
  popup: "rgba(38, 38, 38, 0.96)",
  text: "#F7F7F7",
  textQuiet: "#A8A8A8",
  textFaint: "#949494",
  line: "rgba(255, 255, 255, 0.09)",
  lineStrong: "rgba(255, 255, 255, 0.2)",
  controlLine: "#7E7E7E",
  accent: "#FFFFFF",
  accentHover: "#DEDEDE",
  accentSoft: "#2A3A14",
  accentText: "#FFFFFF",
  onAccent: "#0A0A0A",
  key: "linear-gradient(180deg, #FFFFFF 0%, #E9E9EB 48%, #C2C3C8 100%)",
  keyHover: "linear-gradient(180deg, #FFFFFF 0%, #F3F3F4 48%, #D2D3D7 100%)",
  onKey: "#0A0A0A",
  ground: "radial-gradient(55% 60% at 48% 50%, #1F1F1F 0%, transparent 100%), radial-gradient(30% 45% at 100% 0%, #191919 0%, transparent 100%), #000000",
  highlight: "#B4FC5F",
  highlightHover: "#C6FD85",
  onHighlight: "#020202",
  glow: "transparent",
  glowQuiet: "transparent",
  wellGlow: "transparent",
  control: "rgba(255, 255, 255, 0.09)",
  field: "#262626",
  success: "#B4FC5F",
  successSoft: "#2A3D14",
  warning: "#FBBF24",
  warningSoft: "#352811",
  danger: "#F87171",
  dangerSoft: "#3A1A1A",
  info: "#7DA7FB",
  infoSoft: "#18253F",
  onStatus: "#0C0C0C",
  chart1: "#F7F7F7",
  chart2: "#B4FC5F",
  chart3: "#7E7E7E",
  chart4: "#65A30D",
  chart5: "#3A3A3A",
  chart6: "#C4C4C4",
}

const colours = (c: Palette): Record<string, Value> => ({
  "sf-bg": c.page,
  "sf-bg-subtle": c.pageQuiet,
  "sf-surface": c.card,
  "sf-surface-2": c.cardQuiet,
  "sf-surface-3": c.cardStrong,
  "sf-overlay": c.popup,
  "sf-fg": c.text,
  "sf-fg-muted": readable(c.textQuiet),
  "sf-fg-subtle": readable(c.textFaint),
  "sf-border": c.line,
  "sf-border-strong": c.lineStrong,
  "sf-control-border": readable(c.controlLine),
  "sf-track": readable(c.controlLine),
  "sf-ring": readable(c.accent), // the line around what the keyboard is on
  "sf-accent": c.accent,
  "sf-accent-hover": c.accentHover,
  "sf-accent-soft": c.accentSoft,
  "sf-accent-text": readable(c.accentText),
  "sf-on-accent": readable(c.onAccent),
  "sf-on-accent-hover": readable(c.onAccent),
  "sf-accent-fg": "var(--sf-on-accent)",
  "sf-segment-active-bg": c.key,
  "sf-fill": c.key,
  "sf-fill-hover": c.keyHover,
  "sf-on-fill": readable(c.onKey),
  "sf-selected-bg": c.key,
  "sf-selected-fg": readable(c.onKey),
  "sf-field-fill": c.field,
  "sf-page-ground": c.ground,
  "sf-cta-bg": c.highlight,
  "sf-cta-bg-hover": c.highlightHover,
  "sf-cta-fg": readable(c.onHighlight),
  "sf-success": c.success,
  "sf-success-soft": c.successSoft,
  "sf-success-text": readable(c.success),
  "sf-on-success": readable(c.onStatus),
  "sf-warning": c.warning,
  "sf-warning-soft": c.warningSoft,
  "sf-warning-text": readable(c.warning),
  "sf-on-warning": readable(c.onStatus),
  "sf-danger": c.danger,
  "sf-danger-soft": c.dangerSoft,
  "sf-danger-text": readable(c.danger),
  "sf-on-danger": readable(c.onStatus),
  "sf-info": c.info,
  "sf-info-soft": c.infoSoft,
  "sf-info-text": readable(c.info),
  "sf-on-info": readable(c.onStatus),
  "sf-chart-1": c.chart1,
  "sf-chart-2": c.chart2,
  "sf-chart-3": c.chart3,
  "sf-chart-4": c.chart4,
  "sf-chart-5": c.chart5,
  "sf-chart-6": c.chart6,
})

const shadows = (strength: number): Record<string, Value> => ({
  "sf-shadow-1": `0 1px 2px rgba(0, 0, 0, ${strength})`,
  "sf-shadow-2": `0 4px 16px rgba(0, 0, 0, ${strength})`,
  "sf-shadow-3": `0 12px 32px rgba(0, 0, 0, ${strength * 1.5})`,
  "sf-shadow-overlay": "var(--sf-shadow-dialog)", // the search (Ctrl K), sheets and drawers: as the dialogs
})

// ── 2. Fonts, sizes, corners, motion ────────────────────────────────────────────────────────────────────────────────
const shape: Record<string, Value> = {
  // a web font is loaded in src/app/layout.tsx (next/font) and named here
  "sf-font-sans": "var(--font-urbanist), system-ui, -apple-system, 'Segoe UI', sans-serif",
  "sf-font-display": "var(--sf-font-sans)", // headings and big figures
  "sf-font-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  "sf-text-xs": "12px",
  "sf-text-sm": "13px",
  "sf-text-base": "14px",
  "sf-text-lg": "16px",
  "sf-text-xl": "22px",
  "sf-text-2xl": "34px",
  "sf-text-body": "var(--sf-text-sm)",
  "sf-control-text": "var(--sf-text-sm)", // words on buttons and in fields
  "sf-weight-control": "500",
  "sf-card-title-size": "var(--sf-text-xl)", // card and section titles: large and light
  "sf-card-title-weight": "400",
  "sf-card-title-leading": "1.2",
  // corners
  "sf-radius-control": "14px", // text areas, and small things of several lines
  "sf-radius-field": "19px", // half the height of a field: a pill of one line, and a calm corner on a text area
  "sf-radius-filter": "var(--sf-radius-pill)",
  "sf-radius-surface": "24px", // cards and tables
  "sf-radius-overlay": "20px", // pop-ups
  "sf-radius-pill": "999px",
  "sf-radius-card": "var(--sf-radius-surface)",
  "sf-radius-menu": "var(--sf-radius-overlay)",
  "sf-radius-dialog": "var(--sf-radius-overlay)",
  "sf-radius-button": "14px",
  "sf-radius-nav": "14px",
  // heights
  "sf-control-h-sm": "32px",
  "sf-control-h-md": "38px",
  "sf-control-h-lg": "44px",
  "sf-field-h-md": "var(--sf-control-h-md)",
  "sf-density": "1",
  // motion
  "sf-duration-fast": "150ms",
  "sf-duration-base": "200ms",
  "sf-duration-slow": "320ms",
  "sf-ease": "cubic-bezier(0.2, 0.8, 0.2, 1)",
  // what lies above what: leave as it is
  "sf-z-sticky": "40",
  "sf-z-dialog": "1300",
  "sf-z-popover": "1350",
  "sf-z-toast": "1400",
}

// ── 3. The look of the components ───────────────────────────────────────────────────────────────────────────────────
// "initial" means plain: the component keeps its own flat look. Write a value to give it one.
const look: Record<string, Value> = {
  // the main button and every other filled part; a gradient is allowed
  "sf-cta-border": "transparent",
  "sf-cta-shadow": "0 0 #0000",
  "sf-cta-shadow-hover": "0 0 #0000",
  // a glossy key, lit from above; its colours are in `colours`
  "sf-fill-shadow":
    "3px 7px 14px -2px rgba(0, 0, 0, 0.38), 1px 2px 4px rgba(0, 0, 0, 0.2), inset 0 1px 2px rgba(255, 255, 255, 0.22), inset 0 -2px 3px rgba(0, 0, 0, 0.4)",
  "sf-fill-backdrop": "initial", // for example "blur(12px)"
  "sf-fill-weight": "initial", // for example "600"
  // the selected tab, segment or chip: the same key
  "sf-selected-shadow": "var(--sf-fill-shadow)",
  "sf-selected-border": "transparent",
  // the bar that tabs and segments lie in: one pane of glass, seen on a card and on the page
  "sf-segment-track": "rgba(128, 128, 128, 0.16)",
  "sf-glass-bar-bg": "var(--sf-segment-track)",
  "sf-glass-bar-radius": "17px",
  "sf-glass-bar-tab-radius": "13px",
  "sf-glass-bar-shadow": "inset 0 1px 3px rgba(0, 0, 0, 0.08)",
  "sf-glass-bar-border": "transparent",
  // the same bar on the page itself (filters, the pages of a group): solid, white in light
  "sf-glass-bar-raised-bg": "var(--sf-surface)",
  "sf-glass-bar-raised-shadow": "inset 0 1px 2px rgba(0, 0, 0, 0.05)",
  "sf-glass-bar-raised-tab-h": "36px",
  "sf-segment-fg": "var(--sf-fg-muted)", // only the chosen one is strong
  // the others of a row of chips: only a thin line
  "sf-chip-fill": "transparent",
  "sf-chip-fg": "var(--sf-fg)",
  "sf-chip-border": "var(--sf-border-strong)",
  "sf-chip-hover": "var(--wa-control-bg)",
  "sf-radius-chip": "12px",
  // tabs: "0px" lines and a corner make them pills
  "sf-tab-radius": "12px",
  "sf-tab-line": "0px",
  "sf-tabs-line": "0px",
  "sf-tabs-pad": "0 0 1px",
  // outlined buttons, also the round ones of the frame and those in the cut of a card: the glossy key in white. The fill can only be
  // one colour, so an inner shadow shades it from above to below. On the black bars they stay flat
  "sf-outline-bg": "#FFFFFF",
  "sf-outline-shadow":
    "3px 7px 14px -2px rgba(0, 0, 0, 0.24), 1px 2px 4px rgba(0, 0, 0, 0.14), inset 0 1px 2px #FFFFFF, inset 0 -2px 3px rgba(20, 20, 24, 0.16), inset 0 -24px 20px -14px rgba(20, 20, 24, 0.17)",
  // the red button: the glossy key in red
  "sf-button-shadow":
    "3px 7px 14px -2px rgba(120, 12, 12, 0.36), 1px 2px 4px rgba(0, 0, 0, 0.18), inset 0 1px 2px rgba(255, 255, 255, 0.45), inset 0 14px 14px -10px rgba(255, 255, 255, 0.22), inset 0 -2px 3px rgba(60, 0, 0, 0.4), inset 0 -20px 16px -12px rgba(60, 0, 0, 0.42)",
  // the sign beside a question (`AskDialog`): a small key too
  "sf-ask-icon-radius": "14px",
  "sf-ask-icon-shadow":
    "1px 4px 9px -2px rgba(0, 0, 0, 0.22), 0 1px 3px rgba(0, 0, 0, 0.12), inset 0 1px 2px #FFFFFF, inset 0 -2px 3px rgba(20, 20, 24, 0.12), inset 0 -18px 16px -12px rgba(20, 20, 24, 0.12)",
  // the round one with the letters of a name (`FaceKey`): the same white key, a little lower
  "sf-face-key-bg": "#FFFFFF",
  "sf-face-key-fg": "#4A4A4A",
  "sf-face-key-shadow":
    "1px 4px 9px -2px rgba(0, 0, 0, 0.26), 0 1px 3px rgba(0, 0, 0, 0.16), inset 0 1px 2px #FFFFFF, inset 0 -2px 3px rgba(20, 20, 24, 0.16), inset 0 -20px 16px -12px rgba(20, 20, 24, 0.16)",
  "sf-button-secondary-hover": "var(--sf-surface-3)",
  // fields
  "sf-field-shadow": "inset 0 2px 5px rgba(20, 20, 24, 0.1), inset 0 1px 1px rgba(20, 20, 24, 0.06)", // a little sunk, as the keys are raised
  // a checkbox (`CheckKey`): off a soft white key with a faint tick, on the black glossy key
  "sf-check-key-size": "22px",
  "sf-check-key-radius": "7px",
  "sf-check-key-rest": "0.6",
  "sf-check-key-bg": "linear-gradient(180deg, #FFFFFF 0%, #E9E9E9 100%)",
  "sf-check-key-line": "#858585",
  "sf-check-key-line-on": "transparent",
  "sf-check-key-shadow": "1px 3px 6px -1px rgba(0, 0, 0, 0.26), inset 0 1px 1px #FFFFFF",
  "sf-check-key-shadow-on":
    "2px 4px 8px -1px rgba(0, 0, 0, 0.42), 0 1px 3px rgba(0, 0, 0, 0.24), inset 0 1px 1px rgba(255, 255, 255, 0.3), inset 0 -1px 2px rgba(0, 0, 0, 0.4)",
  // the search: a white pill without a line, lifted by a soft shadow; its button is the glossy key
  "sf-search-shadow": "0 6px 16px -4px rgba(0, 0, 0, 0.22)",
  // cards, tables, notices
  "sf-surface-sheen": "initial", // a gradient over the surface
  "sf-surface-shadow": "0 0 #0000",
  "sf-border-subtle": "transparent", // cards stand out by their white alone
  "sf-chip": "var(--sf-surface-2)",
  "sf-panel": "var(--sf-surface)",
  // menus and dialogs
  "sf-sheet-radius": "32px", // a drawer (`SideSheet`): its two corners towards the page
  "sf-dialog-header-gap": "12px", // the title has a sign before it
  "sf-shadow-menu": "0 20px 40px -12px rgba(0, 0, 0, 0.32), 0 4px 12px rgba(0, 0, 0, 0.1), inset 0 1px 2px #FFFFFF, inset 0 -2px 3px rgba(20, 20, 24, 0.08)",
  "sf-shadow-dialog": "0 32px 70px -20px rgba(0, 0, 0, 0.5), 0 8px 24px rgba(0, 0, 0, 0.16), inset 0 1px 2px #FFFFFF, inset 0 -3px 4px rgba(20, 20, 24, 0.07), inset 0 -60px 50px -40px rgba(20, 20, 24, 0.06)",
  "sf-dialog-bg": "var(--sf-surface)", // solid: the dimmed page would grey it,
  "sf-dialog-backdrop": "var(--sf-mat-backdrop)",
  // the blue "for your information" notice
  "sf-notice-info-bg": "initial",
  "sf-notice-info-border": "initial",
  "sf-notice-info-title": "initial",
  "sf-notice-info-text": "initial",
  // a page's title: large and light, as the big figures are
  "sf-page-header-align": "center",
  // plain tabs: only the chosen one is filled
  "sf-tab-h": "32px",
  "sf-tab-px": "14px",
  "sf-tabs-gap": "4px",
  // the areas that stand against the page: black in light, white in dark (schedule, ask bar, one panel)
  "sf-inverse": "#0A0A0A",
  "sf-on-inverse": "#FFFFFF",
  // the lime card of a row (`NotchCard`, tone "accent")
  "sf-notch-accent": "var(--sf-cta-bg)",
  "sf-notch-on-accent": "var(--sf-cta-fg)",
  // the buttons in the cut of a card are outlined buttons with a lighter edge
  "sf-notch-action-hover": "#EFEFEF",
  "sf-notch-action-line": "rgba(255, 255, 255, 0.9)",
  "sf-notch-raised": "var(--sf-surface)", // the cards of the work to do
  // a select or outlined button on those cards: the same glossy key as everywhere
  "sf-notch-raised-key-bg": "var(--sf-outline-bg)",
  "sf-notch-raised-key-shadow": "var(--sf-outline-shadow)",
  "sf-notch-accent-key-bg": "var(--sf-outline-bg)",
  "sf-notch-accent-key-shadow": "var(--sf-outline-shadow)",
  // what runs now, on the lime track of the schedule: white in both modes
  "sf-schedule-now-bg": "#FFFFFF",
  "sf-schedule-now-fg": "#0A0A0A",
  // the ask bar: a black tray
  "sf-ask-tray": "rgba(10, 10, 10, 0.82)",
  "sf-ask-chip": "rgba(255, 255, 255, 0.14)",
  "sf-ask-backdrop": "blur(16px)",
  // the bar of the chosen rows: black, as the time bar, with the white glossy keys on it; turned over in dark
  "sf-selection-bar-bg": "var(--sf-inverse)",
  "sf-selection-bar-backdrop": "none",
  "sf-selection-bar-border": "transparent",
  "sf-selection-bar-shadow": "0 16px 36px -10px rgba(0, 0, 0, 0.45)",
  "sf-selection-bar-radius": "24px",
  "sf-selection-bar-key-bg": "var(--sf-outline-bg)",
  // the five steps from low to high (`LevelDots`)
  "sf-level-1": "#F98C8C",
  "sf-level-2": "#FBAF6B",
  "sf-level-3": "#F7D94C",
  "sf-level-4": "#B9EC5A",
  "sf-level-5": "#5FE36A",
  // tables: a soft panel, the head a grey bar with round ends, thin lines, the row under the pointer a step lighter
  "sf-table-frame-border": "0px",
  "sf-table-head-bg": "#DEDEDE",
  "sf-table-head-fg": "var(--sf-fg)",
  "sf-table-head-size": "12px",
  "sf-table-head-case": "none",
  "sf-table-head-tracking": "0",
  "sf-table-row-line": "var(--sf-border-strong)",
  "sf-table-row-line-top": "0px",
  "sf-table-row-line-bottom": "1px",
  "sf-table-row-hover": "#FFFFFF",
  "sf-table-cell-py": "11px",
  "sf-table-cell-ps": "18px",
  "sf-table-cell-pe": "18px",
  "sf-table-panel-bg": "rgba(255, 255, 255, 0.8)",
  "sf-table-panel-radius": "28px",
  "sf-table-pager-bg": "rgba(128, 128, 128, 0.18)",
  "sf-page-title-size": "42px",
  "sf-page-title-leading": "1.1",
  "sf-page-title-weight": "400",
}

// ── 4. The frame: top bar, menu, page area ──────────────────────────────────────────────────────────────────────────
const frame = (c: Palette): Record<string, Value> => ({
  // the selected menu entry and the round section icon
  "gg-bg": "var(--sf-cta-bg)",
  "gg-bg-strong": "var(--sf-cta-bg-hover)",
  "gg-shadow": "var(--sf-cta-shadow)",
  "gg-shadow-strong": "var(--sf-cta-shadow-hover)",
  "gg-fg": "var(--sf-cta-fg)",
  "gg-tone": readable(c.accent),
  "gg-tone-text": readable(c.accentText),
  // the gutter around the page area, and the page area
  panel: c.pageQuiet,
  line: "var(--sf-border)",
  dot: "transparent", // no dots on the page area
  "well-highlight": c.wellGlow, // a soft light in its corner
  "orb-1": c.glow,
  "orb-2": c.glowQuiet,
  "control-bg": c.control, // search and the pills in the top bar
  // cards on the home page
  card: c.card,
  "card-elevated": c.cardQuiet,
  "card-border": "var(--sf-border)",
  "card-border-strong": "var(--sf-border-strong)",
  "landing-fg": readable(c.text),
  "landing-fg-2": readable(c.textQuiet),
  // the label beside a menu icon
  "tooltip-bg": c.text,
  "tooltip-fg": readable(c.page),
  "tooltip-border": "transparent",
  // the menu on a phone or tablet, and the dim behind it
  scrim: "rgba(12, 12, 12, 0.45)",
  "scrim-backdrop": "blur(8px)",
  "drawer-bg": c.card,
  "drawer-fg": c.text,
  "drawer-fg-muted": c.textQuiet,
  "drawer-ring": c.accent,
})

const frameShape: Record<string, Value> = {
  "font-shell": "var(--sf-font-sans)",
  "font-landing": "var(--sf-font-sans)",
  "topbar-h": "60px",
  "rail-w": "64px",
  "rail-w-expanded": "160px",
  "panel-w": "280px",
  "well-gap": "10px",
  "well-radius": "22px",
  "hnav-item-h": "36px",
  "hnav-gap": "4px",
  "dot-grid": "24px",
  "shell-ease": "cubic-bezier(0.16, 1, 0.3, 1)",
}

// ── 5. Material: the glass ──────────────────────────────────────────────────────────────────────────────────────────
const material: Material = {
  opacity: 0.62,
  surface: { blur: 28, saturation: 1.6 },
  roles: {
    chrome: { blur: 0 },
    panel: { blur: 0 },
    control: { blur: 16, saturation: 1.4 },
    scrim: { blur: 8 },
  },
  sheen: {
    angle: 135,
    from: "rgba(255, 255, 255, 0.6)",
    to: "rgba(255, 255, 255, 0)",
    toStop: 60,
  },
  highlight: { y: 1, color: "rgba(255, 255, 255, 0.8)" },
  border: "rgba(255, 255, 255, 0.7)",
}
const materialDark = {
  opacity: 0.6,
  sheen: {
    angle: 135,
    from: "rgba(255, 255, 255, 0.06)",
    to: "rgba(255, 255, 255, 0)",
    toStop: 60,
  },
  highlight: { y: 1, color: "rgba(255, 255, 255, 0.08)" },
  border: "rgba(255, 255, 255, 0.1)",
}

/** The values, for the skin that is this one with a side menu (`lime-side-menu.ts`). */
export const limeWorkspace: Skin = {
  id: "lime-workspace", // the same as this file's name
  label: "Lime workspace",
  light: {
    props: { ...shape, ...look, ...colours(LIGHT), ...shadows(0.05) },
    shell: { ...frameShape, ...frame(LIGHT) },
    material,
  },
  dark: {
    props: {
      ...look,
      ...colours(DARK),
      ...shadows(0.4),
      "sf-fill-shadow":
        "0 7px 14px -3px rgba(0, 0, 0, 0.6), inset 0 1px 1px #FFFFFF, inset 0 -2px 3px rgba(20, 20, 24, 0.22)",
      "sf-inverse": "#FFFFFF",
      "sf-on-inverse": "#0A0A0A",
      "sf-notch-raised": "#444444",
      // the lime card writes in black in dark too, so its key stays white
      "sf-notch-accent-key-bg": "#FFFFFF",
      "sf-notch-accent-key-shadow":
        "3px 7px 14px -2px rgba(0, 0, 0, 0.24), 1px 2px 4px rgba(0, 0, 0, 0.14), inset 0 1px 2px #FFFFFF, inset 0 -2px 3px rgba(20, 20, 24, 0.16), inset 0 -24px 20px -14px rgba(20, 20, 24, 0.17)",
      "sf-button-shadow":
        "0 7px 14px -3px rgba(0, 0, 0, 0.7), inset 0 1px 2px rgba(255, 255, 255, 0.6), inset 0 -2px 3px rgba(80, 0, 0, 0.35), inset 0 -20px 16px -12px rgba(120, 10, 10, 0.35)",
      "sf-ask-icon-shadow": "0 4px 9px -2px rgba(0, 0, 0, 0.6), inset 0 1px 2px rgba(255, 255, 255, 0.24), inset 0 -18px 16px -12px rgba(0, 0, 0, 0.45)",
      "sf-field-shadow": "inset 0 2px 5px rgba(0, 0, 0, 0.45)",
      "sf-shadow-dialog": "0 32px 70px -20px rgba(0, 0, 0, 0.9), 0 8px 24px rgba(0, 0, 0, 0.5), inset 0 1px 2px rgba(255, 255, 255, 0.18), inset 0 -60px 50px -40px rgba(0, 0, 0, 0.3)",
      "sf-check-key-bg": "linear-gradient(180deg, #3A3A3A 0%, #242424 100%)",
      "sf-check-key-line": "#8A8A8A",
      "sf-check-key-shadow": "0 1px 3px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.14)",
      "sf-check-key-shadow-on": "0 4px 8px -1px rgba(0, 0, 0, 0.7), inset 0 1px 1px #FFFFFF, inset 0 -1px 2px rgba(20, 20, 24, 0.22)",
      "sf-shadow-menu": "0 20px 40px -12px rgba(0, 0, 0, 0.8), 0 4px 12px rgba(0, 0, 0, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.16)",
      "sf-face-key-bg": "#2A2A2A",
      "sf-face-key-fg": "#E4E4E4",
      "sf-face-key-shadow":
        "0 4px 9px -2px rgba(0, 0, 0, 0.6), inset 0 1px 2px rgba(255, 255, 255, 0.28), inset 0 -2px 3px rgba(0, 0, 0, 0.5), inset 0 -20px 16px -12px rgba(0, 0, 0, 0.6)",
      "sf-outline-bg": "#262626",
      "sf-outline-shadow":
        "0 7px 14px -3px rgba(0, 0, 0, 0.7), inset 0 1px 2px rgba(255, 255, 255, 0.26), inset 0 -2px 3px rgba(0, 0, 0, 0.5), inset 0 14px 14px -10px rgba(255, 255, 255, 0.12), inset 0 -24px 20px -12px rgba(0, 0, 0, 0.7)",
      "sf-notch-action-hover": "#333333",
      "sf-notch-action-line": "rgba(255, 255, 255, 0.06)",
      "sf-table-head-bg": "#363636",
      "sf-table-row-hover": "#2E2E2E",
      "sf-table-panel-bg": "rgba(32, 32, 32, 0.9)",
      "sf-ask-tray": "rgba(255, 255, 255, 0.78)",
      "sf-search-shadow": "0 6px 16px -4px rgba(0, 0, 0, 0.6), inset 0 0 0 1px rgba(255, 255, 255, 0.1)",
      "sf-ask-chip": "rgba(10, 10, 10, 0.1)",
                },
    shell: frame(DARK),
    material: materialDark,
  },
}

export default defineSkin(limeWorkspace)

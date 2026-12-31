import { cn } from "@solonomous/solonomous-supr-ui"
import { useId, type CSSProperties } from "react"

export interface PaperLeavesProps {
  /** For layout only. It fills its box: the paper lies at the start, the leaves at the end. */
  className?: string
}

type Point = readonly [number, number]

const n = (value: number) => Math.round(value * 10) / 10

/** A soft line through all points (Catmull-Rom). */
function through(points: Point[]) {
  return points.slice(0, -1).map((p, i) => {
    const [a, b, c] = [points[i - 1] ?? p, points[i + 1]!, points[i + 2] ?? points[i + 1]!]
    return `C${n(p[0] + (b[0] - a[0]) / 6)} ${n(p[1] + (b[1] - a[1]) / 6)} ${n(b[0] - (c[0] - p[0]) / 6)} ${n(b[1] - (c[1] - p[1]) / 6)} ${b[0]} ${b[1]}`
  }).join("")
}

/**
 * The edge of the cut in each sheet, from the lowest sheet to the top one, in a box of 1100 by 1400: down the wavy side to the tip,
 * then back along the lower edge. The edges part and meet again, as those of cut paper do.
 */
const EDGES: { side: Point[]; floor: Point[] }[] = [
  {
    side: [[590, -40], [582, 80], [530, 150], [486, 205], [472, 300], [440, 400], [340, 470], [274, 530], [270, 585], [312, 628], [360, 690], [336, 752], [258, 812], [214, 860], [212, 920], [224, 1000], [216, 1080], [180, 1138], [105, 1192]],
    floor: [[140, 1202], [226, 1165], [290, 1078], [352, 950], [430, 908], [510, 896], [550, 860], [556, 800], [604, 760], [700, 748], [840, 734], [930, 690], [976, 620], [1040, 566], [1190, 520]],
  },
  {
    side: [[578, -40], [546, 70], [482, 140], [474, 220], [460, 300], [420, 372], [325, 430], [256, 490], [244, 556], [290, 612], [350, 684], [324, 746], [240, 804], [182, 848], [176, 905], [190, 980], [194, 1060], [172, 1122], [108, 1186]],
    floor: [[150, 1212], [250, 1178], [312, 1092], [372, 980], [450, 940], [540, 928], [580, 884], [582, 814], [624, 768], [710, 756], [900, 744], [992, 704], [1032, 640], [1090, 588], [1200, 556]],
  },
  {
    side: [[490, -40], [460, 80], [472, 170], [464, 250], [416, 322], [320, 374], [228, 424], [194, 492], [216, 560], [286, 610], [336, 682], [308, 742], [218, 798], [146, 840], [132, 895], [160, 970], [187, 1050], [172, 1112], [112, 1174]],
    floor: [[156, 1224], [272, 1188], [334, 1100], [396, 1004], [490, 970], [590, 964], [630, 918], [628, 846], [656, 790], [736, 760], [860, 754], [1000, 746], [1160, 740]],
  },
  {
    side: [[412, -40], [432, 90], [405, 200], [326, 290], [198, 350], [136, 410], [134, 490], [196, 552], [268, 610], [296, 680], [270, 742], [194, 794], [112, 838], [92, 895], [114, 970], [155, 1050], [152, 1108], [104, 1164]],
    floor: [[162, 1238], [290, 1200], [354, 1108], [420, 1022], [520, 994], [630, 984], [668, 930], [666, 854], [692, 796], [764, 766], [880, 762], [1000, 760], [1160, 756]],
  },
]
const TIP: Point = [18, 1212]
const SHEETS = EDGES.map(({ side, floor }) => {
  const [sx, sy] = side[0]!
  return `M-60 -60H${sx}V${sy}${through([...side, TIP])}${through([TIP, ...floor])}V1460H-60Z`
})

/** Long leaflets on both sides of a stem that runs `length` to the right; `below` makes those of the lower side shorter. */
function frond(length: number, pairs: number, reach: number, width: number, below = 1) {
  let d = `M0 -5Q${n(length * 0.6)} -5 ${length} 0Q${n(length * 0.6)} 5 0 5Z`
  for (let i = 0; i < pairs; i++) {
    const t = (i + 0.4) / pairs
    for (const up of [-1, 1]) {
      const l = reach * (up > 0 ? below : 1) * (0.72 + 0.28 * Math.sin(Math.PI * t)) * (0.95 + 0.1 * Math.sin(i * 2.4 + up))
      const lean = 0.86 - t * 0.5
      const [x, dx, dy] = [length * (0.06 + t * 0.94), Math.cos(lean), Math.sin(lean) * up]
      // `off` is away from the tip of the frond; the leaflets bend a little towards it
      const at = (along: number, off: number) => `${n(x + dx * along - Math.abs(dy) * off)} ${n(dy * along + dx * off * up)}`
      const line = [at(0, width * 0.35), at(l * 0.25, width), at(l * 0.6, width * 0.9), at(l, -l * 0.07), at(l * 0.6, -width * 0.7), at(l * 0.25, -width), at(0, -width * 0.35)]
      // drawn the same way round on both sides, or they would cut holes into the stem
      const [start, ...rest] = up > 0 ? line.reverse() : line
      d += `M${start}C${rest.slice(0, 3).join(" ")}C${rest.slice(3).join(" ")}Z`
    }
  }
  return d
}

/** A broad leaf with round fingers. `body` is how much of it is not cut. */
function fingers(length: number, pairs: number, reach: number, body: number) {
  let d = `M0 -4C${n(length * 0.15)} ${n(-reach * body)} ${n(length * 0.6)} ${n(-reach * body * 0.7)} ${length} 0C${n(length * 0.6)} ${n(reach * body * 0.7)} ${n(length * 0.15)} ${n(reach * body)} 0 4Z`
  for (let i = 0; i < pairs; i++) {
    const t = (i + 0.5) / pairs
    const l = reach * Math.pow(Math.sin(Math.PI * Math.min(1, 0.3 + t * 0.66)), 0.8)
    const lean = 1.3 - t * 0.75
    // the fingers stand closer to the stem at the tip, so they get thinner there: they never grow together
    const width = (length / pairs) * 0.36 * Math.sin(lean)
    for (const up of [-1, 1]) {
      const [x, dx, dy] = [length * (0.05 + t * 0.88), Math.cos(lean), Math.sin(lean) * up]
      const at = (along: number, off: number) => `${n(x + dx * along - dy * off)} ${n(dy * along + dx * off)}`
      d += `M${at(0, -width * 0.7)}C${at(l * 0.5, -width * 0.7)} ${at(l * 0.7, -width * 1.1)} ${at(l * 0.92, -width * 0.85)}Q${at(l * 1.08, 0)} ${at(l * 0.92, width * 0.85)}C${at(l * 0.7, width * 1.1)} ${at(l * 0.5, width * 0.7)} ${at(0, width * 0.7)}Z`
    }
  }
  return d
}

/** A plain broad leaf, folded along its middle: the upper half and the lower one. */
const blade = (length: number, wide: number) => {
  const half = (up: number) =>
    `M0 0C${n(length * 0.12)} ${n(up * wide * 1.1)} ${n(length * 0.7)} ${n(up * wide * 1.05)} ${length} 0Q${n(length * 0.5)} ${n(up * wide * 0.05)} 0 0Z`
  return { d: half(-1), fold: half(1) }
}

interface Leaf {
  d: string
  /** The lower half of a folded leaf. */
  fold?: string
  /** Where the stem starts, and the way it points, in degrees. */
  x: number
  y: number
  turn: number
  /** How much light it has, in percent. */
  light: number
}
/** From the back to the front. */
const INSIDE: Leaf[] = [
  { ...blade(700, 210), x: 1180, y: 230, turn: 176, light: 52 },
  { ...blade(640, 190), x: 1120, y: 560, turn: 178, light: 46 },
  { ...blade(560, 150), x: 960, y: 760, turn: 188, light: 40 },
  { ...blade(460, 130), x: 660, y: 960, turn: 206, light: 46 },
  { ...blade(420, 110), x: 300, y: 1130, turn: -62, light: 42 },
  { ...blade(520, 170), x: 960, y: 270, turn: 180, light: 76 },
  { ...blade(480, 150), x: 1180, y: 420, turn: 172, light: 64 },
  { d: fingers(640, 7, 170, 0.62), x: 1180, y: 50, turn: 176, light: 72 },
  { ...blade(420, 130), x: 1010, y: 330, turn: 128, light: 78 },
  { ...blade(440, 66), x: 418, y: 466, turn: -17, light: 88 },
  { ...blade(620, 120), x: 330, y: 640, turn: 1, light: 50 },
  { d: frond(560, 7, 240, 13, 0.8), x: 286, y: 596, turn: 9, light: 84 },
]
/** These hang out over the paper. */
const OUTSIDE: Leaf[] = [
  { d: frond(440, 8, 300, 17, 0.62), x: 330, y: 742, turn: 40, light: 78 },
  { d: fingers(430, 10, 132, 0.34), x: 232, y: 878, turn: 63, light: 86 },
]

/** The colours of the sheets from the lowest to the top one, which is the surface around the picture. */
const PAPER = [
  "[fill:color-mix(in_oklab,var(--sf-paper-leaf,var(--sf-accent))_88%,var(--sf-paper-deep,var(--sf-fg)))]",
  "[fill:var(--sf-paper-low,var(--sf-fg-subtle))]",
  "[fill:var(--sf-paper-mid,var(--sf-surface-3))]",
  "[fill:var(--sf-surface)]",
]

/** A picture of cut paper: sheets with a wavy cut, one below the other, and leaves in the depth. It says nothing, so a screen reader skips it. */
export function PaperLeaves({ className }: PaperLeavesProps) {
  const id = useId()
  const leaf = ({ d, fold, x, y, turn, light }: Leaf, i: number) => (
    <g key={i} filter={`url(#${id}near)`}>
      <g
        transform={`translate(${x} ${y}) rotate(${turn})`}
        className="[fill:color-mix(in_oklab,var(--sf-paper-leaf,var(--sf-accent))_var(--light),var(--sf-paper-deep,var(--sf-fg)))]"
        style={{ "--light": `${light}%` } as CSSProperties}
      >
        <path d={d} />
        {fold ? <path d={fold} className="opacity-80" /> : null}
      </g>
    </g>
  )
  const shadow = "[flood-color:var(--sf-paper-shadow,var(--sf-fg))]"
  return (
    <svg data-slot="paper-leaves" aria-hidden="true" viewBox="0 0 1100 1400" preserveAspectRatio="xMinYMid slice" className={cn("block size-full", className)}>
      <defs>
        <filter id={`${id}near`} colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="-2" dy="12" stdDeviation="11" floodOpacity="0.5" className={shadow} />
        </filter>
        <filter id={`${id}far`} colorInterpolationFilters="sRGB" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="12" dy="10" stdDeviation="17" floodOpacity="0.6" className={shadow} />
        </filter>
        <filter id={`${id}glow`} colorInterpolationFilters="sRGB" x="-50%" y="-80%" width="200%" height="260%">
          <feGaussianBlur stdDeviation="32" />
        </filter>
      </defs>
      <rect width="1100" height="1400" className="[fill:color-mix(in_oklab,var(--sf-paper-leaf,var(--sf-accent))_42%,var(--sf-paper-deep,var(--sf-fg)))]" />
      {INSIDE.map(leaf)}
      {SHEETS.map((d, i) => (
        <path key={i} d={d} filter={`url(#${id}far)`} className={PAPER[i]} />
      ))}
      {/* green light that falls through the leaves on the paper */}
      <g filter={`url(#${id}glow)`} className="fill-[var(--sf-paper-leaf,var(--sf-accent))]">
        <ellipse cx="600" cy="1085" rx="170" ry="66" opacity="0.36" />
        <ellipse cx="330" cy="1240" rx="140" ry="36" opacity="0.4" />
      </g>
      {OUTSIDE.map(leaf)}
    </svg>
  )
}

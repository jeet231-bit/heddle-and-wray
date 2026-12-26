import { useId } from 'react'
import type { Draft } from '../content'

/** Real weaving drafts. `over` is true where the vertical thread passes over the horizontal one. */
const drafts: Record<Draft, { size: number; over: (i: number, j: number) => boolean }> = {
  plain: { size: 2, over: (i, j) => (i + j) % 2 === 0 },
  twill: { size: 4, over: (i, j) => (i + j) % 4 < 2 },
  basket: { size: 4, over: (i, j) => (Math.floor(i / 2) + Math.floor(j / 2)) % 2 === 0 },
  herringbone: { size: 16, over: (i, j) => ((i < 8 ? i : 15 - i) + j) % 4 < 2 },
}

export interface Dye {
  ground: string
  warp: string
  weft: string
}

const looks = {
  dark: { ground: '#2e0914', warp: '#d9a3ae', weft: '#7a1c35' },
  madder: { ground: '#4d1021', warp: '#a83453', weft: '#6f1830' },
  rose: { ground: '#b98791', warp: '#f3dfe3', weft: '#d9a3ae' },
} satisfies Record<string, Dye>

const rect = (x: number, y: number, w: number, h: number) => `M${+x.toFixed(2)} ${+y.toFixed(2)}h${+w.toFixed(2)}v${+h.toFixed(2)}h${-w.toFixed(2)}z`

/** An SVG pattern of one repeat of the draft, plus a second pattern holding a single gold thread. */
export function ClothPattern({ id, draft, dye, cell: c, angle = 0 }: { id: string; draft: Draft; dye: Dye; cell: number; angle?: number }) {
  const { size, over } = drafts[draft]
  const g = c * 0.09
  const span = size * c
  let warp = ''
  let weft = ''
  let thread = ''
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      if (over(i, j)) {
        const d = rect(i * c + g, j * c, c - 2 * g, c)
        warp += d
        if (i === 0) thread += d
      } else weft += rect(i * c, j * c + g, c, c - 2 * g)
    }
  }
  const box = { width: span, height: span, patternUnits: 'userSpaceOnUse', patternTransform: angle ? `rotate(${angle})` : undefined }
  return (
    <>
      <pattern id={id} {...box}>
        <rect width={span} height={span} fill={dye.ground} />
        <path d={weft} fill={dye.weft} />
        <path d={warp} fill={dye.warp} />
      </pattern>
      <pattern id={`${id}g`} {...box}>
        <path d={thread} fill="#e0b84c" />
      </pattern>
    </>
  )
}

/** A woven swatch with one gold thread, `gold` pixels or so from the left. Decorative, so hidden from assistive technology. */
export function Weave({ draft, look = 'dark', cell = 12, gold = 60 }: { draft: Draft; look?: keyof typeof looks; cell?: number; gold?: number }) {
  const id = useId()
  const span = drafts[draft].size * cell
  return (
    <svg aria-hidden="true" className="block h-full w-full">
      <defs>
        <ClothPattern id={id} draft={draft} dye={looks[look]} cell={cell} />
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
      <rect className="pull" x={Math.floor(gold / span) * span} width={cell} height="100%" fill={`url(#${id}g)`} />
    </svg>
  )
}

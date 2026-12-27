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

const rect = (x: number, y: number, w: number, h: number) => `M${+x.toFixed(2)} ${+y.toFixed(2)}h${+w.toFixed(2)}v${+h.toFixed(2)}h${-w.toFixed(2)}z`

/** An SVG pattern of one repeat of the draft. */
export function ClothPattern({ id, draft, dye, cell: c, angle = 0 }: { id: string; draft: Draft; dye: Dye; cell: number; angle?: number }) {
  const { size, over } = drafts[draft]
  const g = c * 0.09
  const span = size * c
  let warp = ''
  let weft = ''
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      if (over(i, j)) warp += rect(i * c + g, j * c, c - 2 * g, c)
      else weft += rect(i * c, j * c + g, c, c - 2 * g)
    }
  }
  const box = { width: span, height: span, patternUnits: 'userSpaceOnUse', patternTransform: angle ? `rotate(${angle})` : undefined }
  return (
    <pattern id={id} {...box}>
      <rect width={span} height={span} fill={dye.ground} />
      <path d={weft} fill={dye.weft} />
      <path d={warp} fill={dye.warp} />
    </pattern>
  )
}

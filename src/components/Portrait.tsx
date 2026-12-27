import { useId } from 'react'
import { people, type Draft } from '../content'
import { ClothPattern, type Dye } from './Weave'

interface Figure {
  back: Draft
  front: Draft
  ground: Dye
  figure: Dye
  /** Centre x, centre y, radius x, radius y */
  head: [number, number, number, number]
  tilt: number
  shoulders: string
}

const figures: Figure[] = [
  { back: 'plain', front: 'twill', ground: { weft: '#ddd8d2', warp: '#ffffff', ground: '#bdb5b0' }, figure: { weft: '#8c1f3b', warp: '#b5486a', ground: '#43101f' }, head: [122, 118, 43, 54], tilt: -5, shoulders: 'M20 320C24 226 70 198 122 198s98 28 104 122z' },
  { back: 'twill', front: 'plain', ground: { weft: '#6f1830', warp: '#8c1f3b', ground: '#43101f' }, figure: { weft: '#e8c9d0', warp: '#ffffff', ground: '#b98791' }, head: [132, 112, 40, 52], tilt: 6, shoulders: 'M8 320C10 240 62 192 128 190s112 46 116 130z' },
  { back: 'basket', front: 'herringbone', ground: { weft: '#e0b8c1', warp: '#f3dfe3', ground: '#c08f9a' }, figure: { weft: '#43101f', warp: '#7a1c35', ground: '#1d1a20' }, head: [114, 122, 47, 60], tilt: 4, shoulders: 'M26 320C28 246 60 176 114 176s92 66 98 144z' },
  { back: 'herringbone', front: 'basket', ground: { weft: '#5c1c30', warp: '#83304c', ground: '#3a0d1a' }, figure: { weft: '#cbbfb9', warp: '#f8f7f4', ground: '#8f7f7c' }, head: [126, 114, 42, 50], tilt: -8, shoulders: 'M14 320C20 232 64 194 122 192s104 36 110 128z' },
]

/** Each partner is a figure cut from one cloth and set into another. It is not a likeness of anyone. */
export function Portrait({ slug }: { slug: string }) {
  const id = useId()
  const f = figures[Math.max(0, people.findIndex((p) => p.slug === slug)) % figures.length]
  const [cx, cy, rx, ry] = f.head
  return (
    <svg viewBox="0 0 240 300" aria-hidden="true" className="block w-full">
      <defs>
        <ClothPattern id={`${id}b`} draft={f.back} dye={f.ground} cell={8} />
        <ClothPattern id={`${id}f`} draft={f.front} dye={f.figure} cell={7} angle={f.tilt * 3} />
      </defs>
      <rect width="240" height="300" fill={`url(#${id}b)`} />
      <g fill={`url(#${id}f)`} stroke={f.ground.ground} strokeWidth="3">
        <path d={f.shoulders} />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(${f.tilt} ${cx} ${cy})`} />
      </g>
    </svg>
  )
}

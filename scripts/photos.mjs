/**
 * Downloads the photos listed in photos.json from Unsplash and saves AVIF and WebP copies in public/photos. Also writes src/photos.ts and the README credits.
 * Photos keep their natural colour with a light, cool grade. Only those marked "tint" get the madder tint.
 * "lift" below 1 brightens the midtones; use a smaller number for a darker photo.
 * Only needed after changing photos.json: npm run photos
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = fileURLToPath(new URL('..', import.meta.url))
const list = JSON.parse(readFileSync(`${root}scripts/photos.json`, 'utf8'))
const out = `${root}public/photos`
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

// Shadows to highlights: dark dye, madder, pale rose, ivory. A little of the photo's own colour is kept.
const stops = [[0, '#14060c'], [0.3, '#4b1827'], [0.62, '#b9808a'], [1, '#fff6ec']]
const KEEP = 0.2
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const table = (gamma) => Array.from({ length: 256 }, (_, v) => {
  const t = (v / 255) ** gamma
  let i = 0
  while (i < stops.length - 2 && t > stops[i + 1][0]) i++
  const [[a, from], [b, to]] = [stops[i], stops[i + 1]]
  const k = (t - a) / (b - a)
  return rgb(from).map((c, n) => c + (rgb(to)[n] - c) * k)
})

/** Lifts the exposure, takes a little saturation out and leans very slightly cool. */
function grade(data, channels, lift) {
  const curve = Array.from({ length: 256 }, (_, v) => 255 * (v / 255) ** lift)
  for (let i = 0; i < data.length; i += channels) {
    const [r, g, b] = [curve[data[i]], curve[data[i + 1]], curve[data[i + 2]]]
    const grey = 0.3 * r + 0.59 * g + 0.11 * b
    data[i] = (grey + (r - grey) * 0.86) * 0.985
    data[i + 1] = grey + (g - grey) * 0.86
    data[i + 2] = Math.min(255, (grey + (b - grey) * 0.86) * 1.015)
  }
}

async function load({ raw, crop, flip, smooth, tint, lift = 0.88 }) {
  const res = await fetch(`${raw}?w=2600&q=88&fm=jpg`)
  if (!res.ok) throw new Error(`${raw}: ${res.status}`)
  let img = sharp(Buffer.from(await res.arrayBuffer())).removeAlpha().toColourspace('srgb')
  if (crop) {
    // Fractions of the original: left, top, width, height
    const { width: w, height: h } = await img.metadata()
    img = img.extract({ left: Math.round(crop[0] * w), top: Math.round(crop[1] * h), width: Math.round(crop[2] * w), height: Math.round(crop[3] * h) })
  }
  if (flip) img = img.flop()
  if (smooth) img = img.median(5)
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true })
  if (!tint) {
    grade(data, info.channels, lift)
    return { data, info }
  }
  const map = table(0.92)
  for (let i = 0; i < data.length; i += info.channels) {
    const to = map[Math.round(0.3 * data[i] + 0.59 * data[i + 1] + 0.11 * data[i + 2])]
    for (let c = 0; c < 3; c++) data[i + c] = to[c] * (1 - KEEP) + data[i + c] * KEEP
  }
  return { data, info }
}

const entries = await Promise.all(Object.entries(list).map(async ([name, p]) => {
  const { data, info } = await load(p)
  const widths = (p.widths ?? [480, 800, 1200, 1800]).filter((w) => w <= info.width)
  await Promise.all(widths.flatMap((w) => {
    const sized = sharp(data, { raw: info }).resize(w)
    return [
      sized.clone().avif({ quality: 48, effort: 5 }).toFile(`${out}/${name}-${w}.avif`),
      sized.clone().webp({ quality: 66 }).toFile(`${out}/${name}-${w}.webp`),
    ]
  }))
  return [name, { alt: p.alt, width: info.width, height: info.height, widths }]
}))

writeFileSync(`${root}src/photos.ts`, `/** Written by scripts/photos.mjs. Change scripts/photos.json and run: npm run photos */
export const photos = {
${entries.map(([n, e]) => `  ${/^\w+$/.test(n) ? n : `'${n}'`}: ${JSON.stringify(e)},`).join('\n')}
}
export type PhotoName = keyof typeof photos
`)

const credits = [...new Map(Object.values(list).map((p) => [p.page, `- [${p.alt}](${p.page}) by ${p.by}`])).values()].join('\n')
const readme = readFileSync(`${root}README.md`, 'utf8').replace(/<!-- photos -->[\s\S]*<!-- \/photos -->/, () => `<!-- photos -->\n${credits}\n<!-- /photos -->`)
writeFileSync(`${root}README.md`, readme)
console.log(`${entries.length} photos ready`)

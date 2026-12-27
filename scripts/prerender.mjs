/** Turns the built app into one finished HTML file per route, plus 404.html, a sitemap and robots.txt. */
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { metaFor, ready, render, routes, site, sourceFor } from '../dist-ssr/entry-server.js'
import { vercelConfig } from './vercel-config.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = `${root}dist`

if (readFileSync(`${root}vercel.json`, 'utf8').replace(/\r\n/g, '\n') !== vercelConfig(routes)) {
  console.error('vercel.json does not match the routes in src/content.ts. Run: npm run routes')
  process.exit(1)
}

// Vercel supplies the project's real address at build time.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const origin = host ? `https://${host}` : site.fallbackUrl
const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const template = readFileSync(`${dist}/index.html`, 'utf8')
const fonts = readdirSync(`${dist}/assets`).filter((f) => f.endsWith('.woff2'))

const manifest = JSON.parse(readFileSync(`${dist}/manifest.json`, 'utf8'))
rmSync(`${dist}/manifest.json`)

/** The scripts a page needs beyond the ones every page loads. */
function scripts(path) {
  const found = new Set()
  const visit = (key) => {
    const chunk = manifest[key]
    if (!chunk || found.has(chunk.file)) return
    found.add(chunk.file)
    chunk.imports?.forEach(visit)
  }
  visit(sourceFor(path))
  return [...found].filter((f) => !template.includes(f))
}

function page(path, is404 = false) {
  const meta = metaFor(path)
  const title = escape(meta.title)
  const description = escape(meta.description)
  const url = origin + path
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    is404 ? '<meta name="page" content="404" />' : `<link rel="canonical" href="${url}" />`,
    meta.noindex ? '<meta name="robots" content="noindex" />' : '',
    // The serif is only used in articles.
    ...fonts.filter((f) => !f.startsWith('source-serif') || path.startsWith('/insights/')).map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`),
    ...scripts(path).map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />`),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escape(site.name)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    is404 ? '' : `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${origin}/share.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escape(`${site.name}: ${site.positioning}`)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].filter(Boolean).join('\n    ')
  return template.replace('<!--head-->', () => head).replace('<!--app-->', () => render(path))
}

await ready()
for (const route of routes) {
  const file = `${dist}${route === '/' ? '/index' : route}.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page(route))
}
writeFileSync(`${dist}/404.html`, page('/404', true))

const listed = routes.filter((r) => !metaFor(r).noindex)
writeFileSync(
  `${dist}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((r) => `  <url><loc>${origin}${r}</loc></url>`).join('\n')}\n</urlset>\n`,
)
writeFileSync(`${dist}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
console.log(`Pre-rendered ${routes.length} pages and 404.html for ${origin}`)

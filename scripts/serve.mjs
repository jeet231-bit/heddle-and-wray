/** Serves dist the way Vercel will, by following vercel.json. Usage: npm run preview [port] */
import { createServer } from 'node:http'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const config = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'))
const rewrites = new Map(config.rewrites.map((r) => [r.source, r.destination]))
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain',
}
const port = Number(process.argv[2]) || 4180
const isFile = (p) => existsSync(p) && statSync(p).isFile()

createServer((req, res) => {
  const { pathname, search } = new URL(req.url, 'http://localhost')
  if (pathname !== '/' && pathname.endsWith('/')) {
    res.writeHead(308, { Location: '/' + pathname.replace(/^\/+|\/+$/g, '') + search }).end()
    return
  }
  let file = normalize(join(dist, pathname === '/' ? 'index.html' : pathname))
  let status = 200
  if (!file.startsWith(dist) || !isFile(file)) {
    const to = rewrites.get(pathname)
    file = join(dist, to ?? '404.html')
    if (!to) status = 404
  }
  const type = types[extname(file)] ?? 'application/octet-stream'
  const headers = {
    'Content-Type': type,
    'Cache-Control': pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate',
  }
  let body = readFileSync(file)
  if (/text|xml|javascript/.test(type) && /gzip/.test(req.headers['accept-encoding'] ?? '')) {
    body = gzipSync(body)
    headers['Content-Encoding'] = 'gzip'
  }
  res.writeHead(status, headers).end(body)
}).listen(port, () => console.log(`http://localhost:${port}`))

import { writeFileSync } from 'node:fs'
import { routes } from '../dist-ssr/entry-server.js'
import { vercelConfig } from './vercel-config.mjs'

writeFileSync(new URL('../vercel.json', import.meta.url), vercelConfig(routes))
console.log(`vercel.json now lists ${routes.length} routes.`)

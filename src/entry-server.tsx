import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { App } from './App'
import { pageAt, pages } from './pages'
import { site } from './content'
import { metaFor, routes } from './lib/meta'

export const ready = () => Promise.all(pages.map(({ Page }) => Page.preload()))
/** The source file behind a route, used to find its built code. */
export const sourceFor = (path: string) => `src/pages/${pageAt(path)?.file ?? 'NotFound'}.tsx`
export { metaFor, routes, site }

export const render = (path: string) =>
  renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  )

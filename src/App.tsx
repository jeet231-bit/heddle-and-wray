import { Suspense, useEffect, useRef } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router'
import { Layout } from './components/Layout'
import { site } from './content'
import { useInsights } from './lib/insightStore'
import { metaFor } from './lib/meta'
import { pages } from './pages'
import { NotFound } from './pages/NotFound'

function PageEffects() {
  const { pathname } = useLocation()
  const type = useNavigationType()
  const shown = useRef(pathname)
  const insight = useInsights().find((i) => pathname === `/insights/${i.slug}`)

  useEffect(() => {
    const meta = metaFor(pathname)
    document.title = insight ? `${insight.title} | ${site.name}` : meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', insight?.summary ?? meta.description)
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = new URL(pathname, canonical.href).href
  }, [pathname, insight])

  useEffect(() => {
    if (shown.current === pathname) return
    shown.current = pathname
    // Move screen reader and keyboard users to the new page. Back and Forward keep their scroll position.
    document.getElementById('main')?.focus({ preventScroll: true })
    if (type !== 'POP') window.scrollTo(0, 0)
  }, [pathname, type])

  return null
}

export function App() {
  return (
    <>
      <PageEffects />
      <Layout>
        <Suspense>
          <Routes>
            {pages.map(({ path, Page }) => <Route key={path} path={path} element={<Page />} />)}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </>
  )
}

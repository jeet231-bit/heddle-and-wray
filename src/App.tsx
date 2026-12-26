import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router'
import { Layout } from './components/Layout'
import { site } from './content'
import { useInsights } from './lib/insightStore'
import { metaFor } from './lib/meta'
import { About } from './pages/About'
import { Admin } from './pages/Admin'
import { Careers, RolePage } from './pages/Careers'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { InsightPage, Insights } from './pages/Insights'
import { NotFound } from './pages/NotFound'
import { Offices } from './pages/Offices'
import { AreaPage, Practice } from './pages/Practice'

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
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/practice/:slug" element={<AreaPage />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/:slug" element={<InsightPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/offices" element={<Offices />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:slug" element={<RolePage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </>
  )
}

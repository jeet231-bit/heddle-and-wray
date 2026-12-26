import { lazy, useState, type ComponentType } from 'react'

/**
 * Each page is its own download, so the homepage never pays for the forms or the editor.
 * preload() is awaited before the first render, which lets the finished HTML be taken over
 * without a flash.
 */
function page<N extends string>(name: N, load: () => Promise<Record<N, ComponentType>>) {
  let ready: ComponentType | undefined
  const preload = async () => { ready = (await load())[name] }
  const Later = lazy(async (): Promise<{ default: ComponentType }> => ({ default: (await load())[name] }))
  function Page() {
    const [Now] = useState(() => ready)
    return Now ? <Now /> : <Later />
  }
  return Object.assign(Page, { preload })
}

const practice = () => import('./pages/Practice')

export const pages = [
  { path: '/', file: 'Home', Page: page('Home', () => import('./pages/Home')) },
  { path: '/practice', file: 'Practice', Page: page('Practice', practice) },
  { path: '/practice/:slug', file: 'Practice', Page: page('AreaPage', practice) },
  { path: '/insights', file: 'Insights', Page: page('Insights', () => import('./pages/Insights')) },
  { path: '/insights/:slug', file: 'Insight', Page: page('InsightPage', () => import('./pages/Insight')) },
  { path: '/about', file: 'About', Page: page('About', () => import('./pages/About')) },
  { path: '/offices', file: 'Offices', Page: page('Offices', () => import('./pages/Offices')) },
  { path: '/careers', file: 'Careers', Page: page('Careers', () => import('./pages/Careers')) },
  { path: '/careers/:slug', file: 'Role', Page: page('RolePage', () => import('./pages/Role')) },
  { path: '/contact', file: 'Contact', Page: page('Contact', () => import('./pages/Contact')) },
  { path: '/admin', file: 'Admin', Page: page('Admin', () => import('./pages/Admin')) },
]

export function pageAt(pathname: string) {
  const [, section = '', slug] = pathname.split('/')
  return pages.find((p) => p.path === (slug ? `/${section}/:slug` : `/${section}`))
}

export const preload = async (pathname: string) => pageAt(pathname)?.Page.preload()

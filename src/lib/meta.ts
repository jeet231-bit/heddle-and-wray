import { insights, practiceAreas, roles, site } from '../content'

export interface Meta {
  title: string
  description: string
  noindex?: boolean
}

const pages: Record<string, Meta> = {
  '/': {
    title: `${site.name}: advice for mid-sized companies in Mumbai, Dubai and New York`,
    description: 'Strategy, transactions and capital raising for the owners and boards of mid-sized companies. A concept site by Jeet Panchaal.',
  },
  '/practice': {
    title: `Practice areas | ${site.name}`,
    description: 'Strategy, transactions, capital raising and market entry. What each team does and when owners tend to call.',
  },
  '/insights': {
    title: `Insights | ${site.name}`,
    description: 'Short, practical articles on selling a company, raising money and opening in a new market.',
  },
  '/about': {
    title: `About the firm | ${site.name}`,
    description: 'How the firm began, how it works, and the four partners who lead it from Mumbai, Dubai and New York.',
  },
  '/offices': {
    title: `Offices in Mumbai, Dubai and New York | ${site.name}`,
    description: 'Local time in each office, when it is open, and the hours when two offices are at their desks together.',
  },
  '/careers': {
    title: `Careers | ${site.name}`,
    description: 'Open roles in strategy, transactions and capital raising, and what working at the firm is like.',
  },
  '/contact': {
    title: `Discuss a mandate | ${site.name}`,
    description: 'Tell us what you are deciding. Your enquiry goes to the partner who leads that practice area.',
  },
  '/admin': {
    title: `Admin demo | ${site.name}`,
    description: 'A concept editor that shows how a client could update articles on their own site.',
    noindex: true,
  },
}

const notFound: Meta = {
  title: `Page not found | ${site.name}`,
  description: 'There is no page at this address.',
  noindex: true,
}

export const routes: string[] = [
  '/',
  '/practice',
  ...practiceAreas.map((a) => `/practice/${a.slug}`),
  '/insights',
  ...insights.map((i) => `/insights/${i.slug}`),
  '/about',
  '/offices',
  '/careers',
  ...roles.map((r) => `/careers/${r.slug}`),
  '/contact',
  '/admin',
]

export function metaFor(pathname: string): Meta {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (pages[path]) return pages[path]
  const [, section, slug] = path.split('/')
  if (section === 'practice') {
    const a = practiceAreas.find((x) => x.slug === slug)
    if (a) return { title: `${a.name} | ${site.name}`, description: `${a.summary} How we work, what we do and when to call.` }
  }
  if (section === 'insights') {
    const i = insights.find((x) => x.slug === slug)
    if (i) return { title: `${i.title} | ${site.name}`, description: i.summary }
  }
  if (section === 'careers') {
    const r = roles.find((x) => x.slug === slug)
    if (r) return { title: `${r.title}, ${r.city} | ${site.name}`, description: `${r.summary} ${r.type}, based in ${r.city}.` }
  }
  return notFound
}

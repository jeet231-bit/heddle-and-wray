import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { buttonVariants } from './ui/button-variants'
import { practiceAreas, site } from '../content'

const nav = [
  ['/practice', 'Practice'],
  ['/insights', 'Insights'],
  ['/about', 'About'],
  ['/offices', 'Offices'],
  ['/careers', 'Careers'],
] as const

function ConceptLine() {
  return (
    <aside aria-label="About this concept site" className="on-dark bg-ink text-bleached">
      <p className="wrap py-2 font-sans text-[0.9375rem] leading-snug">
        {site.name} is a concept site designed and built by{' '}
        <a href={site.builder.url} className="link">{site.builder.name}</a>. It’s not a real business.
      </p>
    </aside>
  )
}

function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const mark = 'decoration-madder decoration-[3px] underline-offset-8 aria-[current=page]:underline'
  return (
    <header className="relative z-20 bg-bleached">
      <div className="wrap flex min-h-20 items-center justify-between gap-6">
        <Link to="/" className="font-sans text-[1.625rem] leading-none font-semibold tracking-[-0.02em] text-vat">{site.name}</Link>
        <nav aria-label="Main" className="hidden items-center gap-8 text-[1.125rem] lg:flex">
          {nav.map(([to, label]) => (
            <NavLink key={to} to={to} className={`inline-flex min-h-11 items-center hover:underline ${mark}`}>{label}</NavLink>
          ))}
          <NavLink to="/contact" className={buttonVariants({ size: 'sm' })}>Contact</NavLink>
        </nav>
        <button
          ref={toggle}
          type="button"
          className="min-h-11 px-2 text-[1.125rem] font-medium underline decoration-madder decoration-[3px] underline-offset-8 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <nav id="mobile-nav" aria-label="Main" hidden={!open} className="absolute inset-x-0 top-full bg-bleached pb-8 shadow-[0_24px_40px_rgb(29_26_32/0.35)] lg:hidden">
        <ul className="wrap">
          {[...nav, ['/contact', 'Contact'] as const].map(([to, label]) => (
            <li key={to}>
              <NavLink to={to} className={`flex min-h-14 items-center text-[1.75rem] font-medium tracking-[-0.015em] ${mark}`}>{label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

function Footer() {
  const list = 'space-y-1 [&_a]:inline-flex [&_a]:min-h-9 [&_a]:items-center [&_a]:underline-offset-4 [&_a]:hover:underline'
  return (
    <footer className="on-dark border-t border-[#7d3a4c] bg-vat pt-14 pb-16 font-sans text-[1.0625rem] text-rose">
      <div className="wrap grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="text-[1.625rem] leading-none font-semibold tracking-[-0.02em] text-white">{site.name}</p>
          <p className="mt-4">Mumbai, Dubai and New York.</p>
          <p className="mt-1">{site.email}</p>
        </div>
        <nav aria-label="Practice areas">
          <ul className={list}>
            {practiceAreas.map((a) => <li key={a.slug}><Link to={`/practice/${a.slug}`}>{a.name}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Footer">
          <ul className={list}>
            {nav.slice(1).map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
            <li><Link to="/admin">Admin demo</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}

export function CallToAction({ area }: { area?: string }) {
  return (
    <section className="on-dark bg-vat text-white">
      <div className="wrap section grid items-end gap-10 lg:grid-cols-[1.6fr_1fr]">
        <h2 className="max-w-[14ch] text-title">Tell us what you are deciding.</h2>
        <div>
          <p className="max-w-md text-lede text-rose">A partner reads every enquiry. If we are the wrong firm for it, we will say so.</p>
          <Link to={area ? `/contact?area=${area}` : '/contact'} className={buttonVariants({ variant: 'gold', className: 'mt-8' })}>Discuss a mandate</Link>
        </div>
      </div>
    </section>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only z-50 bg-white px-5 py-3 font-sans text-ink focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:px-5 focus:py-3">Skip to content</a>
      <ConceptLine />
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  )
}

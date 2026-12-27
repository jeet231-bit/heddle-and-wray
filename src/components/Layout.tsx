import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Photo } from './Photo'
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
      <p className="wrap py-2 text-[0.875rem] leading-snug">
        {site.name} is a concept site designed and built by{' '}
        <a href={site.builder.url} className="link">{site.builder.name}</a>. It’s not a real business.
      </p>
    </aside>
  )
}

function Header() {
  const { pathname } = useLocation()
  /** On the homepage the header sits over the hero photo. */
  const over = pathname === '/'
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

  const mark = 'decoration-current decoration-2 underline-offset-8 aria-[current=page]:underline'
  return (
    <header className={`z-20 ${over ? 'on-dark absolute inset-x-0 text-bleached' : 'relative bg-bleached'}`}>
      <div className="wrap flex min-h-20 items-center justify-between gap-6">
        <Link to="/" className="headline inline-flex min-h-11 items-center text-[1.375rem] leading-none">{site.name}</Link>
        <nav aria-label="Main" className="hidden items-center gap-8 text-[1rem] lg:flex">
          {nav.map(([to, label]) => (
            <NavLink key={to} to={to} className={`inline-flex min-h-11 items-center hover:underline ${mark}`}>{label}</NavLink>
          ))}
          <NavLink to="/contact" className={buttonVariants({ size: 'sm', variant: over ? 'light' : 'default' })}>Contact</NavLink>
        </nav>
        <button
          ref={toggle}
          type="button"
          className="min-h-11 px-2 text-[1rem] font-medium underline decoration-current decoration-2 underline-offset-8 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <nav id="mobile-nav" aria-label="Main" hidden={!open} className="absolute inset-x-0 top-full bg-vat pt-4 pb-8 text-bleached on-dark lg:hidden">
        <ul className="wrap">
          {[...nav, ['/contact', 'Contact'] as const].map(([to, label]) => (
            <li key={to}>
              <NavLink to={to} className={`headline flex min-h-14 items-center text-[1.625rem] leading-none ${mark}`}>{label}</NavLink>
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
    <footer className="on-dark bg-ink pt-14 pb-16 text-[1rem] text-[#cdc9d0]">
      <div className="wrap grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="headline text-[1.375rem] leading-none text-white">{site.name}</p>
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

/** The closing invitation. Use `dark` when the section above it is light. */
export function CallToAction({ area, dark = false }: { area?: string; dark?: boolean }) {
  return (
    <section className={`defer relative ${dark ? 'night' : 'bg-white'}`}>
      <div className="h-64 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[46%]"><Photo name="facade" sizes="(min-width: 1024px) 50vw, 100vw" /></div>
      <div className="wrap section">
        <div className="lg:w-1/2">
          <h2 className="max-w-[13ch] text-title">Tell us what you are deciding.</h2>
          <p className="mt-6 max-w-md text-lede text-slate">A partner reads every enquiry. If we are the wrong firm for it, we will say so.</p>
          <Link to={area ? `/contact?area=${area}` : '/contact'} className={buttonVariants({ variant: dark ? 'light' : 'default', className: 'mt-9' })}>Discuss a mandate</Link>
        </div>
      </div>
    </section>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only z-50 bg-white px-5 py-3 text-ink focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:px-5 focus:py-3">Skip to content</a>
      <ConceptLine />
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  )
}

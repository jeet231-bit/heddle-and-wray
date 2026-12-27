import { Link } from 'react-router'
import { site } from '../content'
import { photos } from '../photos'
import { srcSet } from './Photo'
import { buttonVariants } from './ui/button-variants'

/** Traces the lights of Marine Drive in the photo's own coordinates, then carries on out to sea. */
const seafront = 'M-20 1228C130 1172 290 1106 450 1048C640 982 860 938 1080 915C1240 899 1390 890 1530 890C1760 890 1990 878 2240 846'

export function Hero() {
  const wide = '(min-width: 640px)'
  return (
    <section className="on-dark relative isolate flex min-h-[45rem] flex-col overflow-hidden bg-[#14060c] text-bleached lg:min-h-[min(54rem,calc(100svh-2.25rem))]">
      <picture>
        <source type="image/avif" media={wide} srcSet={srcSet('hero-wide', 'avif')} sizes="max(100vw, 85rem)" />
        <source type="image/avif" srcSet={srcSet('hero-tall', 'avif')} sizes="100vw" />
        <source type="image/webp" media={wide} srcSet={srcSet('hero-wide', 'webp')} sizes="max(100vw, 85rem)" />
        <img src="/photos/hero-tall-720.webp" alt={photos['hero-wide'].alt} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      </picture>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(#14060ccc,#14060c22_45%,#14060c00_60%,#14060ca6)]" />
      {/* The same crop and centring as the photo, so the thread stays on the seafront at any size. */}
      <svg aria-hidden="true" viewBox="0 215 2212 1229" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 hidden h-full w-full sm:block">
        <path d={seafront} pathLength="1" className="thread thread-open" strokeWidth="2.8" />
      </svg>
      <svg aria-hidden="true" viewBox="640 0 800 1659" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 h-full w-full sm:hidden">
        <path d={seafront} pathLength="1" className="thread thread-open" strokeWidth="3.4" />
      </svg>
      <div className="wrap flex grow flex-col justify-between gap-60 pt-28 pb-10 lg:pt-36 lg:pb-14">
        <h1 className="max-w-[5.6em] text-display sm:max-w-[9.4em]">{site.positioning}</h1>
        <div className="max-w-[27rem] font-sans lg:self-end">
          <p className="text-[1.125rem] leading-[1.45] sm:text-[1.3125rem]">{site.intro}</p>
          <Link to="/contact" className={buttonVariants({ className: 'mt-6 hover:bg-bleached hover:text-ink' })}>Discuss a mandate</Link>
        </div>
      </div>
    </section>
  )
}

/** A single thread crossing the page between two sections. */
export function Thread() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className="block h-16 w-full lg:h-28">
      <path d="M-10 30C240 30 380 104 720 96S1180 20 1450 44" pathLength="1" className="thread thread-scroll" strokeWidth="2" />
    </svg>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { buttonVariants } from './ui/button-variants'
import { site } from '../content'

const still = (
  <picture>
    <source media="(max-width: 1023px)" srcSet="/hero-still-small.webp" />
    <img src="/hero-still.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
  </picture>
)

/** The moving cloth, or the still image for reduced motion and devices that cannot draw it smoothly. */
function Cloth() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [mode, setMode] = useState<'waiting' | 'moving' | 'still'>('waiting')

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMode('still')
      return
    }
    let stop: (() => void) | null = null
    let cancelled = false
    const start = async () => {
      try {
        const { startThreads } = await import('../hero/threads')
        if (cancelled || !canvas.current) return
        stop = await startThreads(canvas.current, () => setMode('still'))
        if (cancelled) {
          stop?.()
          return
        }
        setMode(stop ? 'moving' : 'still')
      } catch {
        if (!cancelled) setMode('still')
      }
    }
    // Wait until the page itself is ready, so the words always come first.
    const whenIdle = () => {
      if ('requestIdleCallback' in window) requestIdleCallback(() => void start(), { timeout: 1200 })
      else setTimeout(() => void start(), 200)
    }
    if (document.readyState === 'complete') whenIdle()
    else window.addEventListener('load', whenIdle, { once: true })
    return () => {
      cancelled = true
      window.removeEventListener('load', whenIdle)
      stop?.()
    }
  }, [])

  return (
    <div aria-hidden="true" className="relative h-[19rem] sm:h-[24rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[64%]">
      <canvas ref={canvas} className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${mode === 'moving' ? 'opacity-100' : 'opacity-0'}`} />
      {mode === 'still' && still}
      <noscript>{still}</noscript>
    </div>
  )
}

export function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-vat text-white">
      <div className="wrap relative z-10 flex flex-col justify-center pt-12 pb-10 lg:min-h-[min(46rem,calc(100svh-7.5rem))] lg:py-20">
        <h1 className="max-w-[11ch] text-display">{site.positioning}</h1>
        <p className="mt-7 max-w-[27rem] text-lede text-rose">{site.intro}</p>
        <div className="mt-9">
          <Link to="/contact" className={buttonVariants({ variant: 'gold' })}>Discuss a mandate</Link>
        </div>
      </div>
      <Cloth />
    </section>
  )
}

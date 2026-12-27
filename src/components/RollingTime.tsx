import { useEffect, useRef, useState } from 'react'

/** One digit. When it changes, the old figure rolls up and the new one follows it in. */
function Digit({ value }: { value: string }) {
  const [shown, setShown] = useState(value)
  const strip = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (shown === value) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setShown(value)
    let live = true
    const settle = () => live && setShown(value)
    // Loaded at the first change of minute, so it costs nothing when the page opens.
    import('motion/mini').then(
      ({ animate }) => {
        if (live && strip.current) animate(strip.current, { transform: ['translateY(0em)', 'translateY(-1em)'] }, { duration: 0.6, ease: [0.22, 1, 0.36, 1] }).then(settle)
      },
      settle,
    )
    return () => { live = false }
  }, [value, shown])

  return (
    <span className="inline-block h-[1em] w-[0.6em] overflow-hidden text-center align-top">
      <span key={shown} ref={strip} className="relative block">
        <span className="block h-[1em]">{shown}</span>
        {shown !== value && <span className="absolute top-full left-0 block h-[1em]">{value}</span>}
      </span>
    </span>
  )
}

/** A clock face whose digits roll. Adapted from the Counter on React Bits (reactbits.dev), cut down to four digits and run on Motion. */
export function RollingTime({ time }: { time: string }) {
  return (
    <time dateTime={time}>
      <span className="sr-only">{time}</span>
      <span aria-hidden="true">{[...time].map((c, i) => (c === ':' ? <span key={i} className="relative -top-[0.07em]">:</span> : <Digit key={i} value={c} />))}</span>
    </time>
  )
}

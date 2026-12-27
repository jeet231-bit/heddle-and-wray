import { Photo } from './Photo'
import { RollingTime } from './RollingTime'
import { offices, type Office } from '../content'
import { clock, localParts, officeStatus, useNow, utcOffset } from '../lib/time'

/** A city's photo with its local time over it. */
export function CityClock({ office, now, tall = false, as: Name = 'h3' }: { office: Office; now: Date | null; tall?: boolean; as?: 'h2' | 'h3' }) {
  const parts = now && localParts(now, office.timeZone)
  const status = now && officeStatus(now, office)
  return (
    <div className={`relative flex items-end p-4 lg:p-6 ${tall ? 'min-h-[25rem] lg:min-h-[36rem]' : 'min-h-[25rem] lg:min-h-[30rem]'}`}>
      <div className="absolute inset-0"><Photo name={office.photo} sizes={tall ? '(min-width: 1024px) 60vw, 150vw' : '(min-width: 768px) 55vw, 150vw'} /></div>
      <div className="day relative px-5 py-4 lg:px-6 lg:pt-5">
        <Name className="text-sub">{office.city}</Name>
        <p className="headline mt-2 whitespace-nowrap text-[clamp(2.75rem,2.3rem+1.6vw,4rem)] leading-none">
          {parts ? <RollingTime time={parts.time} /> : <span aria-hidden="true">--:--</span>}
        </p>
        <p className="mt-3 max-w-[15rem] text-[0.9375rem] leading-snug text-slate">{parts && status ? `${parts.weekday}. ${status.text}` : 'Checking local time'}</p>
      </div>
    </div>
  )
}

const START = 6
const END = 30
const pct = (h: number) => ((h - START) / (END - START)) * 100
const hours = (n: number) => (n === 0 ? 'no hours' : n === 1 ? 'one hour' : `${n} hours`)

/** The three working days laid over one another, on Dubai time because Dubai sits in the middle. */
export function WorkingDay() {
  const now = useNow()
  const base = offices.find((o) => o.city === 'Dubai')!
  const rows = offices.map((o) => {
    const shift = now ? utcOffset(now, base.timeZone) - utcOffset(now, o.timeZone) : 0
    return { city: o.city, from: o.opens + shift, to: o.closes + shift }
  })
  const shared = (a: number, b: number) => Math.max(0, Math.min(rows[a].to, rows[b].to) - Math.max(rows[a].from, rows[b].from))
  const marker = now ? ((localParts(now, base.timeZone).decimal - START + 24) % 24) + START : START

  return (
    <div className={now ? '' : 'invisible'}>
      <div className="relative" role="img" aria-label={rows.map((r) => `${r.city} works ${clock(r.from)} to ${clock(r.to)} Dubai time`).join('. ')}>
        {rows.map((r) => (
          <div key={r.city} className="pb-4">
            <p className="text-[1rem] font-medium">{r.city}</p>
            <div className="relative h-10 bg-linen">
              <div className="absolute inset-y-0 bg-madder" style={{ left: `${pct(r.from)}%`, width: `${pct(r.to) - pct(r.from)}%` }} />
              <div className="absolute -inset-y-1 w-[3px] bg-white outline-2 outline-vat" style={{ left: `${pct(marker)}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between text-[0.9375rem] text-slate tabular-nums" aria-hidden="true">
        {[6, 12, 18, 24, 30].map((h) => <span key={h}>{clock(h)}</span>)}
      </div>
      <p className="mt-6 max-w-[38rem]">
        Shown in Dubai time. On a working day, Mumbai and Dubai share {hours(shared(0, 1))}, and Dubai and New York share {hours(shared(1, 2))}. The white line is now, {clock(marker)} in Dubai.
      </p>
    </div>
  )
}

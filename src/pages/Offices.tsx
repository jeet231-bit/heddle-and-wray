import { CityClock, WorkingDay } from '../components/Clocks'
import { CallToAction } from '../components/Layout'
import { PageHead } from '../components/PageHead'
import { offices, people } from '../content'
import { clock, useNow } from '../lib/time'

export function Offices() {
  const now = useNow()
  return (
    <>
      <PageHead title="Mumbai, Dubai and New York">
        <p>When Mumbai is finishing for the day, New York is just starting.</p>
      </PageHead>
      <ul>
        {offices.map((o, n) => {
          const partners = people.filter((p) => p.city === o.city)
          return (
            <li key={o.city} className={n % 2 ? 'night' : ''}>
              <div className={`wrap grid items-end gap-x-14 gap-y-7 lg:grid-cols-12 ${n ? 'section' : 'pb-16 lg:pb-28'}`}>
              <div className={`lg:col-span-8 ${n % 2 ? 'lg:order-last' : ''}`}><CityClock office={o} now={now} tall as="h2" /></div>
              <div className="lg:col-span-4">
                <p className="headline text-heading">{o.summary}</p>
                <p className="mt-4 text-slate">{o.text}</p>
                <p className="mt-5 text-[1rem]">Open Monday to Friday, {clock(o.opens)} to {clock(o.closes)} local time.</p>
                {partners.length > 0 && (
                  <p className="mt-1 text-[1rem]">{partners.length > 1 ? 'Partners' : 'Partner'} here: {partners.map((p) => p.name).join(' and ')}.</p>
                )}
              </div>
              </div>
            </li>
          )
        })}
      </ul>
      <section className="night">
        <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
        <h2 className="max-w-[14ch] text-heading">One working day, three cities</h2>
        <WorkingDay />
        </div>
      </section>
      <CallToAction />
    </>
  )
}

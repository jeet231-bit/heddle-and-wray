import { Clock, WorkingDay } from '../components/Clocks'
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
      <ul className="wrap space-y-6 pb-8">
        {offices.map((o) => {
          const partners = people.filter((p) => p.city === o.city)
          return (
            <li key={o.city} className="grid gap-x-16 gap-y-8 bg-white p-7 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:p-14">
              <div>
                <h2 className="mb-6 text-heading">{o.city}</h2>
                <Clock office={o} now={now} />
              </div>
              <div className="lg:pt-3">
                <p className="font-sans text-sub font-medium">{o.summary}</p>
                <p className="mt-3 max-w-[34rem] text-slate">{o.text}</p>
                <p className="mt-5 font-sans text-[1.0625rem]">Open Monday to Friday, {clock(o.opens)} to {clock(o.closes)} local time.</p>
                {partners.length > 0 && (
                  <p className="mt-1 font-sans text-[1.0625rem]">{partners.length > 1 ? 'Partners' : 'Partner'} here: {partners.map((p) => p.name).join(' and ')}.</p>
                )}
              </div>
            </li>
          )
        })}
      </ul>
      <section className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
        <h2 className="max-w-[12ch] text-heading">One working day, three cities</h2>
        <WorkingDay />
      </section>
      <CallToAction />
    </>
  )
}

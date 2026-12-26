import { Link } from 'react-router'
import { ClockRow } from '../components/Clocks'
import { Hero } from '../components/Hero'
import { CallToAction } from '../components/Layout'
import { Weave } from '../components/Weave'
import { areaBySlug, engagements, practiceAreas } from '../content'
import { useInsights } from '../lib/insightStore'
import { formatDate } from '../lib/time'

export function Home() {
  const [lead, ...others] = engagements.slice(0, 3)
  const [first, ...rest] = useInsights()
  const leadArea = areaBySlug(lead.area)!
  return (
    <>
      <Hero />

      <section className="defer">
        <div className="wrap section">
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="text-heading">What we do</h2>
              <p className="mt-5 max-w-sm text-slate">Four teams, each led by a partner who stays with you from the first call to the last page.</p>
            </div>
            <ul className="space-y-4">
              {practiceAreas.map((a) => (
                <li key={a.slug}>
                  <Link to={`/practice/${a.slug}`} className="pull-host group grid grid-cols-[5.5rem_1fr] items-center gap-x-5 bg-white sm:grid-cols-[9rem_1fr] sm:gap-x-9">
                    <span className="block h-full min-h-32"><Weave draft={a.draft} look="madder" cell={11} gold={45} /></span>
                    <span className="block py-6 pr-5">
                      <span className="block font-sans text-sub font-medium tracking-[-0.015em] decoration-weld decoration-[3px] underline-offset-[6px] group-hover:underline sm:text-[2rem]">{a.name}</span>
                      <span className="mt-1.5 block text-[1.0625rem] leading-normal text-slate sm:text-[1.125rem]">{a.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="defer bg-white">
        <div className="wrap section">
          <h2 className="text-heading">Selected engagements</h2>
          <p className="mt-4 max-w-xl text-slate">Invented for this concept, and written the way a real firm would publish them: without names.</p>
          <div className="mt-14 grid gap-x-16 gap-y-14 lg:grid-cols-[1.25fr_1fr]">
            <article>
              <div className="pull-on h-64 sm:h-[26rem]"><Weave draft={leadArea.draft} look="dark" cell={26} gold={230} /></div>
              <h3 className="mt-7 max-w-[20ch] text-heading">{lead.title}</h3>
              <p className="mt-2 font-sans text-[1.0625rem] text-slate">{lead.client}. {leadArea.name}, led from {lead.city}.</p>
              <p className="mt-4 max-w-[36rem]">{lead.text}</p>
            </article>
            <div className="space-y-14 lg:pt-24">
              {others.map((e) => {
                const area = areaBySlug(e.area)!
                return (
                  <article key={e.title}>
                    <div className="pull-on h-28"><Weave draft={area.draft} look="rose" cell={14} gold={120} /></div>
                    <h3 className="mt-5 text-sub">{e.title}</h3>
                    <p className="mt-1 font-sans text-[1.0625rem] text-slate">{e.client}. {area.name}, led from {e.city}.</p>
                    <p className="mt-3">{e.text}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="defer">
        <div className="wrap section">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-heading">Insights</h2>
            <Link to="/insights" className="link font-sans text-[1.125rem] font-medium text-madder">All insights</Link>
          </div>
          <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-[1.25fr_1fr]">
            <article>
              <h3 className="max-w-[17ch] text-title">
                <Link to={`/insights/${first.slug}`} className="decoration-weld decoration-[4px] underline-offset-8 hover:underline">{first.title}</Link>
              </h3>
              <p className="mt-6 max-w-[34rem] text-lede text-slate">{first.summary}</p>
              <p className="mt-4 font-sans text-[1.0625rem] text-slate"><time dateTime={first.date}>{formatDate(first.date)}</time></p>
            </article>
            <div className="space-y-10 lg:pt-2">
              {rest.map((i) => (
                <article key={i.slug}>
                  <h3 className="text-sub">
                    <Link to={`/insights/${i.slug}`} className="decoration-weld decoration-[3px] underline-offset-[6px] hover:underline">{i.title}</Link>
                  </h3>
                  <p className="mt-2 text-slate">{i.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="defer bg-linen">
        <div className="wrap section">
          <h2 className="mb-12 text-heading">What time it is for us</h2>
          <ClockRow />
          <p className="mt-12">
            <Link to="/offices" className="link font-sans text-[1.125rem] font-medium text-madder">See our offices and shared hours</Link>
          </p>
        </div>
      </section>

      <CallToAction />
    </>
  )
}

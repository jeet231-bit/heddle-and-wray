import { Link, useParams } from 'react-router'
import { CallToAction } from '../components/Layout'
import { PageHead } from '../components/PageHead'
import { Photo } from '../components/Photo'
import { Portrait } from '../components/Portrait'
import { areaBySlug, engagements, personBySlug, practiceAreas } from '../content'
import { useInsights } from '../lib/insightStore'
import { NotFound } from './NotFound'

export function Practice() {
  return (
    <>
      <PageHead title="Four kinds of decision, one way of working">
        <p>Most mandates touch more than one team. You will still have one partner to call.</p>
      </PageHead>
      <ul className="wrap space-y-14 pb-28 lg:space-y-20">
        {practiceAreas.map((a, n) => (
          <li key={a.slug}>
            <Link to={`/practice/${a.slug}`} className="group grid items-center gap-x-14 gap-y-6 lg:grid-cols-12">
              <span className={`zoom block h-64 sm:h-96 lg:h-[30rem] lg:col-span-7 ${n % 2 ? 'lg:order-last' : ''}`}><Photo name={a.photo} sizes="(min-width: 1024px) 58vw, 120vw" eager={n === 0} /></span>
              <span className="block lg:col-span-5">
                <span className="block font-display text-title tracking-[-0.015em] decoration-madder decoration-2 underline-offset-8 group-hover:underline">{a.name}</span>
                <span className="mt-4 block max-w-[30rem] text-lede text-slate">{a.summary}</span>
                <span className="mt-5 block max-w-[30rem]">Often starts with: “{a.callUs[0]}”</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <CallToAction />
    </>
  )
}

export function AreaPage() {
  const area = areaBySlug(useParams().slug)
  const insights = useInsights()
  if (!area) return <NotFound />
  const lead = personBySlug(area.lead)!
  const related = insights.filter((i) => i.areas.includes(area.slug))
  const work = engagements.filter((e) => e.area === area.slug)
  return (
    <>
      <section className="on-dark relative isolate flex min-h-[34rem] flex-col justify-end overflow-hidden bg-[#14060c] text-bleached lg:min-h-[42rem]">
        <div className="absolute inset-0 -z-20"><Photo name={area.photo} sizes="max(100vw, 60rem)" eager /></div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(#14060c33,#14060cd9)]" />
        <div className="wrap pt-40 pb-12 lg:pb-16">
          <h1 className="text-display">{area.name}</h1>
          <p className="mt-5 max-w-[30ch] font-display text-heading">{area.headline}</p>
        </div>
      </section>

      <section className="wrap section grid gap-x-16 gap-y-14 lg:grid-cols-[1.5fr_1fr]">
        <p className="max-w-[38rem] text-lede">{area.intro}</p>
        <div>
          <h2 className="text-sub">Owners tend to call when</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-madder">
            {area.callUs.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap section">
          <h2 className="text-heading">What we take on</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {area.work.map((w) => (
              <div key={w.title}>
                <dt className="font-display text-sub">{w.title}</dt>
                <dd className="mt-3 text-slate">{w.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.5fr]">
        <h2 className="text-heading">How it runs</h2>
        <ol className="space-y-9">
          {area.steps.map((s, n) => (
            <li key={s.title} className="grid grid-cols-[2.75rem_1fr]">
              <span aria-hidden="true" className="font-display text-sub text-madder">{n + 1}</span>
              <div>
                <h3 className="text-sub">{s.title}</h3>
                <p className="mt-2 max-w-[34rem] text-slate">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-linen">
        <div className="wrap section grid gap-x-16 gap-y-16 lg:grid-cols-[1fr_1.5fr]">
          <div className="max-w-64">
            <Portrait slug={lead.slug} />
            <h2 className="mt-5 text-sub">{lead.name}</h2>
            <p className="font-sans text-[1.0625rem] text-slate">Leads {area.name.toLowerCase()} from {lead.city}</p>
          </div>
          <div>
            <h2 className="text-heading">From our work</h2>
            {work.map((e) => (
              <article key={e.title} className="mt-8">
                <h3 className="text-sub">{e.title}</h3>
                <p className="mt-1 font-sans text-[1.0625rem] text-slate">{e.client}</p>
                <p className="mt-3 max-w-[38rem]">{e.text}</p>
              </article>
            ))}
            <h2 className="mt-14 text-sub">Read next</h2>
            <ul className="mt-3 space-y-2">
              {related.map((i) => <li key={i.slug}><Link to={`/insights/${i.slug}`} className="link text-madder">{i.title}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>
      <CallToAction area={area.slug} />
    </>
  )
}

import { Link, useParams } from 'react-router'
import { CallToAction } from '../components/Layout'
import { PageHead } from '../components/PageHead'
import { Portrait } from '../components/Portrait'
import { Weave } from '../components/Weave'
import { areaBySlug, engagements, personBySlug, practiceAreas } from '../content'
import { useInsights } from '../lib/insightStore'
import { NotFound } from './NotFound'

export function Practice() {
  return (
    <>
      <PageHead title="Four kinds of decision, one way of working">
        <p>Most mandates touch more than one team. You will still have one partner to call.</p>
      </PageHead>
      <ul className="wrap space-y-6 pb-28 lg:space-y-10">
        {practiceAreas.map((a) => (
          <li key={a.slug}>
            <Link to={`/practice/${a.slug}`} className="pull-host group grid bg-white lg:grid-cols-[1fr_1.4fr]">
              <span className="block h-40 lg:h-full lg:min-h-80"><Weave draft={a.draft} look="madder" cell={20} gold={90} /></span>
              <span className="block p-7 sm:p-10 lg:p-14">
                <span className="block font-sans text-heading font-medium tracking-[-0.018em] decoration-weld decoration-[3px] underline-offset-8 group-hover:underline">{a.name}</span>
                <span className="mt-4 block max-w-[34rem] text-lede text-slate">{a.summary}</span>
                <span className="mt-6 block max-w-[34rem]">Often starts with: “{a.callUs[0]}”</span>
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
      <section className="on-dark bg-vat text-white">
        <div className="wrap grid gap-x-16 gap-y-12 pt-14 pb-16 lg:grid-cols-[1.5fr_1fr] lg:py-24">
          <div>
            <h1 className="text-title">{area.name}</h1>
            <p className="mt-6 max-w-[24ch] font-sans text-heading text-rose">{area.headline}</p>
          </div>
          <div className="pull-on h-48 lg:h-full lg:min-h-80"><Weave draft={area.draft} look="dark" cell={22} gold={200} /></div>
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
                <dt className="font-sans text-sub font-medium">{w.title}</dt>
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
              <span aria-hidden="true" className="font-sans text-sub text-madder tabular-nums">{n + 1}</span>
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

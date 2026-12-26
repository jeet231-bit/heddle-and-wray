import { Link, useParams, useSearchParams } from 'react-router'
import { CallToAction } from '../components/Layout'
import { PageHead } from '../components/PageHead'
import { Portrait } from '../components/Portrait'
import { Weave } from '../components/Weave'
import { areaBySlug, personBySlug, practiceAreas } from '../content'
import { useInsights } from '../lib/insightStore'
import { formatDate, useHydrated } from '../lib/time'
import { NotFound } from './NotFound'

const minutes = (body: string) => Math.max(1, Math.round(body.split(/\s+/).length / 220))

export function Insights() {
  const insights = useInsights()
  const [params, setParams] = useSearchParams()
  const hydrated = useHydrated()
  const active = hydrated ? areaBySlug(params.get('area') ?? '') : undefined
  const shown = insights.filter((i) => !active || i.areas.includes(active.slug))
  const pick = (area?: string) => setParams(area ? { area } : {}, { replace: true, preventScrollReset: true })
  const button = 'btn min-h-11 bg-white px-4 text-[1.0625rem] hover:bg-linen aria-pressed:bg-madder aria-pressed:text-white'
  return (
    <>
      <PageHead title="What we tell clients, written down">
        <p>Short articles on the questions owners ask us most.</p>
      </PageHead>
      <section className="wrap pb-28">
        <div role="group" aria-label="Filter by practice area" className="flex flex-wrap gap-2">
          <button type="button" className={button} aria-pressed={!active} onClick={() => pick()}>All</button>
          {practiceAreas.map((a) => (
            <button key={a.slug} type="button" className={button} aria-pressed={active?.slug === a.slug} onClick={() => pick(a.slug)}>{a.name}</button>
          ))}
        </div>
        <p role="status" className="mt-5 font-sans text-[1.0625rem] text-slate">
          {shown.length === 1 ? '1 article' : `${shown.length} articles`}{active ? ` on ${active.name.toLowerCase()}` : ''}
        </p>
        <ul className="mt-8 space-y-6">
          {shown.map((i) => (
            <li key={i.slug} className="pull-host grid bg-white md:grid-cols-[14rem_1fr] lg:grid-cols-[20rem_1fr]">
              <div className="h-28 md:h-full"><Weave draft={areaBySlug(i.areas[0])!.draft} look="rose" cell={16} gold={70} /></div>
              <article className="p-7 sm:p-10">
                <h2 className="max-w-[24ch] text-heading">
                  <Link to={`/insights/${i.slug}`} className="decoration-weld decoration-[3px] underline-offset-8 hover:underline">{i.title}</Link>
                </h2>
                <p className="mt-4 max-w-[36rem] text-slate">{i.summary}</p>
                <p className="mt-5 font-sans text-[1.0625rem] text-slate">
                  <time dateTime={i.date}>{formatDate(i.date)}</time>, {personBySlug(i.author)?.name}. {minutes(i.body)} minute read.
                </p>
              </article>
            </li>
          ))}
        </ul>
      </section>
      <CallToAction />
    </>
  )
}

function Body({ text }: { text: string }) {
  return (
    <div className="space-y-6 text-[1.1875rem] leading-[1.68] sm:text-[1.25rem]">
      {text.split(/\n\s*\n/).map((block, n) => {
        const t = block.trim()
        if (!t) return null
        return t.startsWith('## ') ? <h2 key={n} className="pt-6 text-[1.75rem] leading-tight">{t.slice(3)}</h2> : <p key={n}>{t}</p>
      })}
    </div>
  )
}

export function InsightPage() {
  const { slug } = useParams()
  const insights = useInsights()
  const insight = insights.find((i) => i.slug === slug)
  if (!insight) return <NotFound />
  const author = personBySlug(insight.author)!
  return (
    <>
      <article className="break-words">
        <header className="wrap pt-16 pb-14 lg:pt-28">
          <h1 className="max-w-[19ch] text-title">{insight.title}</h1>
          <p className="mt-7 max-w-[38rem] text-lede text-slate">{insight.summary}</p>
          {insight.edited && (
            <p className="mt-8 max-w-[38rem] border-l-4 border-weld pl-4 font-sans text-[1.0625rem]">
              You are reading your own edited version, saved in this browser. <Link to="/admin" className="link text-madder">Change or reset it</Link>
            </p>
          )}
        </header>
        <div className="pull-on h-24"><Weave draft={areaBySlug(insight.areas[0])!.draft} look="madder" cell={16} gold={330} /></div>
        <div className="wrap grid gap-x-16 gap-y-14 pt-16 pb-28 lg:grid-cols-[minmax(0,40rem)_1fr]">
          <Body text={insight.body} />
          <aside className="font-sans text-[1.0625rem] lg:justify-self-end">
            <div className="w-36"><Portrait slug={author.slug} /></div>
            <p className="mt-4 text-[1.25rem] font-medium">{author.name}</p>
            <p className="text-slate">{author.role}, {author.city}</p>
            <p className="mt-4 text-slate"><time dateTime={insight.date}>{formatDate(insight.date)}</time></p>
            <ul className="mt-4 space-y-1">
              {insight.areas.map((a) => <li key={a}><Link to={`/practice/${a}`} className="link text-madder">{areaBySlug(a)!.name}</Link></li>)}
            </ul>
          </aside>
        </div>
      </article>
      <section className="bg-linen">
        <div className="wrap section">
          <h2 className="text-heading">Keep reading</h2>
          <ul className="mt-8 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {insights.filter((i) => i.slug !== slug).map((i) => (
              <li key={i.slug}>
                <h3 className="text-sub"><Link to={`/insights/${i.slug}`} className="decoration-madder decoration-2 underline-offset-[6px] hover:underline">{i.title}</Link></h3>
                <p className="mt-2 text-slate">{i.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallToAction area={insight.areas[0]} />
    </>
  )
}

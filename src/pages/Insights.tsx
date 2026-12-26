import { Link, useSearchParams } from 'react-router'
import { CallToAction } from '../components/Layout'
import { PageHead } from '../components/PageHead'
import { Swap } from '../components/Motion'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import { Weave } from '../components/Weave'
import { areaBySlug, personBySlug, practiceAreas } from '../content'
import { useInsights } from '../lib/insightStore'
import { formatDate, useHydrated } from '../lib/time'

const minutes = (body: string) => Math.max(1, Math.round(body.split(/\s+/).length / 220))

export function Insights() {
  const insights = useInsights()
  const [params, setParams] = useSearchParams()
  const hydrated = useHydrated()
  const active = hydrated ? areaBySlug(params.get('area') ?? '') : undefined
  const shown = insights.filter((i) => !active || i.areas.includes(active.slug))
  const pick = (area?: string) => setParams(area ? { area } : {}, { replace: true, preventScrollReset: true })
  const tab = active?.slug ?? 'all'
  const tabs = [{ slug: 'all', name: 'All' }, ...practiceAreas]
  return (
    <>
      <PageHead title="What we tell clients, written down">
        <p>Short articles on the questions owners ask us most.</p>
      </PageHead>
      <section className="wrap pb-28">
        <Tabs value={tab} onValueChange={(v) => pick(v === 'all' ? undefined : v)}>
          <TabsList aria-label="Filter by practice area">
            {tabs.map((t) => <TabsTrigger key={t.slug} value={t.slug}>{t.name}</TabsTrigger>)}
          </TabsList>
          <p role="status" className="mt-5 font-sans text-[1.0625rem] text-slate">
            {shown.length === 1 ? '1 article' : `${shown.length} articles`}{active ? ` on ${active.name.toLowerCase()}` : ''}
          </p>
          <TabsContent value={tab} className="mt-8">
            <Swap id={tab}>
              <ul className="space-y-6">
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
            </Swap>
          </TabsContent>
        </Tabs>
      </section>
      <CallToAction />
    </>
  )
}

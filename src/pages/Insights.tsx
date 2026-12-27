import { Link, useSearchParams } from 'react-router'
import { CallToAction } from '../components/Layout'
import { PageHead } from '../components/PageHead'
import { Swap } from '../components/Motion'
import { Photo } from '../components/Photo'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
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
              <ul className="grid gap-x-12 gap-y-14 lg:grid-cols-2">
                {shown.map((i, n) => {
                  const lead = n === 0
                  return (
                    <li key={i.slug} className={lead ? 'lg:col-span-2' : ''}>
                      <article className={lead ? 'grid items-end gap-x-12 gap-y-6 lg:grid-cols-[1.7fr_1fr]' : ''}>
                        <Link to={`/insights/${i.slug}`} tabIndex={-1} aria-hidden="true" className={`zoom block ${lead ? 'h-72 sm:h-[32rem]' : 'h-64 sm:h-80'}`}>
                          <Photo name={i.photo} sizes={lead ? '(min-width: 1024px) 62vw, 130vw' : '(min-width: 1024px) 50vw, 110vw'} eager={lead} />
                        </Link>
                        <div className={lead ? '' : 'mt-6'}>
                          <h2 className="text-heading">
                            <Link to={`/insights/${i.slug}`} className="decoration-madder decoration-2 underline-offset-8 hover:underline">{i.title}</Link>
                          </h2>
                          <p className="mt-4 max-w-[36rem] text-slate">{i.summary}</p>
                          <p className="mt-4 font-sans text-[1.0625rem] text-slate">
                            <time dateTime={i.date}>{formatDate(i.date)}</time>, {personBySlug(i.author)?.name}. {minutes(i.body)} minute read.
                          </p>
                        </div>
                      </article>
                    </li>
                  )
                })}
              </ul>
            </Swap>
          </TabsContent>
        </Tabs>
      </section>
      <CallToAction />
    </>
  )
}

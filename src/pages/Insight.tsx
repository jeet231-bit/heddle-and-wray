import { Link, useParams } from 'react-router'
import { ArticleBody } from '../components/ArticleBody'
import { CallToAction } from '../components/Layout'
import { Photo } from '../components/Photo'
import { Portrait } from '../components/Portrait'
import { areaBySlug, personBySlug } from '../content'
import { useInsights } from '../lib/insightStore'
import { formatDate } from '../lib/time'
import { NotFound } from './NotFound'

export function InsightPage() {
  const { slug } = useParams()
  const insights = useInsights()
  const insight = insights.find((i) => i.slug === slug)
  if (!insight) return <NotFound />
  const author = personBySlug(insight.author)!
  return (
    <>
      <article className="break-words">
        <header className="wrap pt-14 pb-12 lg:pt-20">
          <h1 className="max-w-[19ch] text-title">{insight.title}</h1>
          <p className="mt-7 max-w-[38rem] text-lede text-slate">{insight.summary}</p>
          {insight.edited && (
            <p className="mt-8 max-w-[38rem] border-l-4 border-madder pl-4 font-sans text-[1.0625rem]">
              You are reading your own edited version, saved in this browser. <Link to="/admin" className="link text-madder">Change or reset it</Link>
            </p>
          )}
        </header>
        <div className="h-72 sm:h-[28rem] lg:h-[38rem]"><Photo name={insight.photo} sizes="max(100vw, 50rem)" eager /></div>
        <div className="wrap grid gap-x-16 gap-y-14 pt-16 pb-28 lg:grid-cols-[minmax(0,40rem)_1fr]">
          <ArticleBody text={insight.body} />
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
                <Link to={`/insights/${i.slug}`} className="group block">
                  <span className="zoom block h-56 sm:h-72"><Photo name={i.photo} sizes="(min-width: 768px) 50vw, 100vw" /></span>
                  <h3 className="mt-5 text-sub decoration-madder decoration-2 underline-offset-[6px] group-hover:underline">{i.title}</h3>
                </Link>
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

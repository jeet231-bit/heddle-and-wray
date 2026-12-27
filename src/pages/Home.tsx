import { Link } from 'react-router'
import { CityClock } from '../components/Clocks'
import { Hero, Thread } from '../components/Hero'
import { CallToAction } from '../components/Layout'
import { Photo } from '../components/Photo'
import { areaBySlug, engagements, offices, practiceAreas, proof, type Engagement } from '../content'
import { useInsights } from '../lib/insightStore'
import { formatDate, useNow } from '../lib/time'

const from = (e: Engagement) => `${areaBySlug(e.area)!.name}, led from ${e.city}`

function Story({ of: e, tint = '' }: { of: Engagement; tint?: string }) {
  return (
    <>
      <p className={tint}>
        <span className="headline block text-[clamp(2.75rem,2.2rem+2vw,4.25rem)] leading-none">{e.outcome.figure}</span>
        <span className="mt-2 block text-[1rem] leading-snug font-medium">{e.outcome.label}</span>
      </p>
      <h3 className="mt-6 max-w-[24ch] text-sub">{e.title}</h3>
      <p className="mt-2 max-w-[38rem] text-[1rem]">{e.text}</p>
      <p className={`mt-4 text-[0.9375rem] ${tint && 'text-slate'}`}>{from(e)}</p>
    </>
  )
}

const pad = 'p-6 sm:p-8'
const cardPhoto = (e: Engagement, sizes: string) => e.photo && <Photo name={e.photo} sizes={sizes} />

function Engagements() {
  const [siblings, sale, debt, office, competitor] = engagements
  return (
    <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-5">
      <article className="day flex flex-col lg:col-span-7 lg:row-span-2">
        <div className="zoom relative h-72 sm:h-[26rem] lg:h-auto lg:grow"><div className="h-full lg:absolute lg:inset-0">{cardPhoto(siblings, '(min-width: 1024px) 70vw, 130vw')}</div></div>
        <div className={pad}><Story of={siblings} tint="text-madder" /></div>
      </article>
      <article className={`bg-primary text-white lg:col-span-5 ${pad}`}><Story of={sale} /></article>
      <article className="day lg:col-span-5">
        <div className="zoom h-56">{cardPhoto(debt, '(min-width: 1024px) 42vw, 100vw')}</div>
        <div className={pad}><Story of={debt} tint="text-madder" /></div>
      </article>
      <article className="day lg:col-span-5">
        <div className="zoom h-56 lg:h-64">{cardPhoto(competitor, '(min-width: 1024px) 42vw, 100vw')}</div>
        <div className={pad}><Story of={competitor} tint="text-madder" /></div>
      </article>
      <article className="day grid sm:grid-cols-2 lg:col-span-7">
        <div className="zoom h-64 sm:h-full"><div className="h-full">{cardPhoto(office, '(min-width: 640px) 70vw, 100vw')}</div></div>
        <div className={`flex flex-col justify-center ${pad}`}><Story of={office} tint="text-madder" /></div>
      </article>
    </div>
  )
}

export function Home() {
  const now = useNow()
  const [first, ...rest] = useInsights()
  const title = 'decoration-madder decoration-2 underline-offset-[6px] group-hover:underline'
  return (
    <>
      <Hero />

      <section aria-label="The firm in numbers" className="wrap pt-14 pb-12 lg:pt-20">
        <dl className="grid grid-cols-[1.3fr_1fr] gap-x-5 gap-y-10 lg:grid-cols-[1fr_1.15fr_1.6fr_auto] lg:gap-x-8">
          {proof.map((p) => (
            <div key={p.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-3 text-[1rem] leading-snug text-slate">{p.label}</dt>
              <dd className="headline text-[clamp(2.5rem,1.75rem+3.4vw,4.75rem)] leading-none">{p.figure}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-9 text-[0.9375rem] text-slate">Figures are invented for this concept.</p>
      </section>

      <section className="defer">
        <div className="wrap pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="grid items-end gap-x-16 gap-y-4 lg:grid-cols-2">
            <h2 className="max-w-[18ch] text-title">Four teams, and one partner to call</h2>
            <p className="max-w-md text-lede text-slate lg:justify-self-end">The partner who takes your first call is the one who signs the last page.</p>
          </div>
          <ul className="mt-12 grid gap-x-5 gap-y-6 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4">
            {practiceAreas.map((a) => (
              <li key={a.slug}>
                <Link to={`/practice/${a.slug}`} className="group grid grid-cols-[8rem_1fr] items-center gap-5 sm:block">
                  <span className="zoom block h-40 sm:h-[clamp(20rem,30vw,28rem)]"><Photo name={a.photo} sizes="(min-width: 1024px) 45vw, (min-width: 640px) 60vw, 60vw" /></span>
                  <span className="block sm:mt-5">
                    <span className={`block headline text-sub ${title}`}>{a.name}</span>
                    <span className="mt-2 block text-pretty text-[1rem] leading-normal text-slate">{a.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Thread />

      <section className="night">
        <div className="wrap section">
          <h2 className="text-title">Selected engagements</h2>
          <p className="mt-4 max-w-xl text-lede text-slate">Invented for this concept, and written the way a real firm would publish them: without names.</p>
          <Engagements />
        </div>
      </section>

      <section className="defer">
        <div className="wrap section">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-title">Insights</h2>
            <Link to="/insights" className="link text-[1rem] font-medium text-madder">All insights</Link>
          </div>
          <div className="mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-[1.7fr_1fr]">
            <article>
              <Link to={`/insights/${first.slug}`} className="group block">
                <span className="zoom block h-72 sm:h-[30rem]"><Photo name={first.photo} sizes="(min-width: 1024px) 60vw, 130vw" /></span>
                <h3 className={`mt-6 max-w-[24ch] text-heading ${title}`}>{first.title}</h3>
              </Link>
              <p className="mt-4 max-w-[36rem] text-lede text-slate">{first.summary}</p>
              <p className="mt-3 text-[1rem] text-slate"><time dateTime={first.date}>{formatDate(first.date)}</time></p>
            </article>
            <div className="grid content-start gap-10 sm:grid-cols-2 lg:grid-cols-1">
              {rest.map((i) => (
                <article key={i.slug}>
                  <Link to={`/insights/${i.slug}`} className="group block">
                    <span className="zoom block h-52"><Photo name={i.photo} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" /></span>
                    <h3 className={`mt-5 text-sub ${title}`}>{i.title}</h3>
                  </Link>
                  <p className="mt-2 text-[1rem] text-slate">{i.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="defer night">
        <div className="wrap section">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-title">What time it is for us</h2>
            <Link to="/offices" className="link text-[1rem] font-medium text-madder">See our offices and shared hours</Link>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-5">
            {offices.map((o) => <li key={o.city}><CityClock office={o} now={now} /></li>)}
          </ul>
        </div>
      </section>

      <CallToAction />
    </>
  )
}

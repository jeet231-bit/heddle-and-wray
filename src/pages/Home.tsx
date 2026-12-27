import { Link } from 'react-router'
import { CityClock } from '../components/Clocks'
import { Hero, Thread } from '../components/Hero'
import { CallToAction } from '../components/Layout'
import { Photo } from '../components/Photo'
import { areaBySlug, engagements, offices, practiceAreas, proof, type Engagement } from '../content'
import { useInsights } from '../lib/insightStore'
import { formatDate, useNow } from '../lib/time'

const from = (e: Engagement) => `${areaBySlug(e.area)!.name}, led from ${e.city}`

function Outcome({ of: e, className = '' }: { of: Engagement; className?: string }) {
  return (
    <p className={className}>
      <span className="block font-display text-[clamp(4rem,3rem+3.4vw,6.5rem)] leading-[0.9] tracking-[-0.025em]">{e.outcome.figure}</span>
      <span className="mt-2 block font-sans text-[1.125rem] leading-snug">{e.outcome.label}</span>
    </p>
  )
}

/** Text over a full-size photo. */
function PhotoCard({ of: e, sizes, className }: { of: Engagement; sizes: string; className: string }) {
  return (
    <article className={`relative isolate flex flex-col justify-end overflow-hidden bg-[#14060c] p-6 text-bleached sm:p-9 ${className}`}>
      <div className="zoom absolute inset-0 -z-20"><Photo name={e.photo} sizes={sizes} /></div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#14060cf2,#14060ccc_16rem,#14060c99_22rem,#14060c1a_32rem)]" />
      <Outcome of={e} />
      <h3 className="mt-7 max-w-[22ch] text-sub">{e.title}</h3>
      <p className="mt-2 max-w-[36rem] text-[1.0625rem]">{e.text}</p>
      <p className="mt-4 font-sans text-[1rem]">{from(e)}</p>
    </article>
  )
}

function Engagements() {
  const [siblings, sale, debt, office, competitor] = engagements
  return (
    <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-5">
      <PhotoCard of={siblings} sizes="(min-width: 1024px) 58vw, 150vw" className="min-h-[36rem] lg:col-span-7 lg:row-span-2" />
      <article className="flex flex-col justify-between gap-8 bg-madder p-6 text-white sm:p-9 lg:col-span-5">
        <Outcome of={sale} />
        <div>
          <h3 className="max-w-[22ch] text-sub">{sale.title}</h3>
          <p className="mt-2 text-[1.0625rem]">{sale.text}</p>
          <p className="mt-4 font-sans text-[1rem]">{from(sale)}</p>
        </div>
      </article>
      <PhotoCard of={debt} sizes="(min-width: 1024px) 42vw, 130vw" className="min-h-[26rem] lg:col-span-5" />
      <article className="grid bg-bleached sm:grid-cols-2 lg:col-span-8">
        <div className="zoom h-64 sm:h-full"><Photo name={office.photo} sizes="(min-width: 1024px) 45vw, (min-width: 640px) 70vw, 100vw" /></div>
        <div className="flex flex-col justify-between gap-8 p-6 sm:p-9">
          <Outcome of={office} className="text-madder" />
          <div>
            <h3 className="text-sub">{office.title}</h3>
            <p className="mt-2 text-[1.0625rem]">{office.text}</p>
            <p className="mt-4 font-sans text-[1rem] text-slate">{from(office)}</p>
          </div>
        </div>
      </article>
      <PhotoCard of={competitor} sizes="(min-width: 1024px) 50vw, 130vw" className="min-h-[28rem] lg:col-span-4" />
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
              <dt className="mt-3 font-sans text-[1.125rem] leading-snug text-slate">{p.label}</dt>
              <dd className="font-display text-[clamp(4.25rem,3rem+4vw,6.75rem)] leading-[0.9] tracking-[-0.025em]">{p.figure}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-9 font-sans text-[1rem] text-slate">Figures are invented for this concept.</p>
      </section>

      <section className="defer">
        <div className="wrap pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="grid items-end gap-x-16 gap-y-4 lg:grid-cols-2">
            <h2 className="max-w-[14ch] text-title">Four teams, and one partner to call</h2>
            <p className="max-w-md text-lede text-slate lg:justify-self-end">The partner who takes your first call is the one who signs the last page.</p>
          </div>
          <ul className="mt-12 grid gap-x-5 gap-y-6 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4">
            {practiceAreas.map((a) => (
              <li key={a.slug}>
                <Link to={`/practice/${a.slug}`} className="group grid grid-cols-[8rem_1fr] items-center gap-5 sm:block">
                  <span className="zoom block h-40 sm:h-[clamp(20rem,30vw,28rem)]"><Photo name={a.photo} sizes="(min-width: 1024px) 45vw, (min-width: 640px) 60vw, 60vw" /></span>
                  <span className="block sm:mt-5">
                    <span className={`block font-display text-[2rem] leading-none tracking-[-0.015em] ${title}`}>{a.name}</span>
                    <span className="mt-2 block text-pretty text-[1.0625rem] leading-normal text-slate">{a.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Thread />

      <section className="bg-white">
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
            <Link to="/insights" className="link font-sans text-[1.125rem] font-medium text-madder">All insights</Link>
          </div>
          <div className="mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-[1.7fr_1fr]">
            <article>
              <Link to={`/insights/${first.slug}`} className="group block">
                <span className="zoom block h-72 sm:h-[30rem]"><Photo name={first.photo} sizes="(min-width: 1024px) 60vw, 130vw" /></span>
                <h3 className={`mt-6 max-w-[22ch] text-[clamp(2.25rem,1.7rem+2.4vw,3.75rem)] leading-none ${title}`}>{first.title}</h3>
              </Link>
              <p className="mt-4 max-w-[36rem] text-lede text-slate">{first.summary}</p>
              <p className="mt-3 font-sans text-[1.0625rem] text-slate"><time dateTime={first.date}>{formatDate(first.date)}</time></p>
            </article>
            <div className="grid content-start gap-10 sm:grid-cols-2 lg:grid-cols-1">
              {rest.map((i) => (
                <article key={i.slug}>
                  <Link to={`/insights/${i.slug}`} className="group block">
                    <span className="zoom block h-52"><Photo name={i.photo} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" /></span>
                    <h3 className={`mt-5 text-sub ${title}`}>{i.title}</h3>
                  </Link>
                  <p className="mt-2 text-[1.0625rem] text-slate">{i.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="defer">
        <div className="wrap pb-24 lg:pb-32">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-title">What time it is for us</h2>
            <Link to="/offices" className="link font-sans text-[1.125rem] font-medium text-madder">See our offices and shared hours</Link>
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

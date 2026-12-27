import { Link } from 'react-router'
import { PageHead } from '../components/PageHead'
import { Photo } from '../components/Photo'
import { roles } from '../content'

export function Careers() {
  return (
    <>
      <PageHead title="Work where the partners do the work">
        <p>You will sit in the meetings, hold the pen and hear the client’s answer for yourself. In return we expect care, candour and a tidy model.</p>
      </PageHead>
      <div className="h-80 sm:h-[30rem] lg:h-[38rem]"><Photo name="windows" sizes="max(100vw, 57rem)" eager /></div>
      <section className="wrap section">
        <h2 className="text-heading">Open roles</h2>
        <ul className="mt-8 space-y-4">
          {roles.map((r) => (
            <li key={r.slug}>
              <Link to={`/careers/${r.slug}`} className="group grid gap-x-12 gap-y-3 bg-white p-7 sm:p-9 lg:grid-cols-[1.3fr_1fr] lg:items-center">
                <span>
                  <span className="block font-display text-sub decoration-madder decoration-2 underline-offset-[6px] group-hover:underline sm:text-[2rem]">{r.title}</span>
                  <span className="mt-1.5 block text-slate">{r.summary}</span>
                </span>
                <span className="font-sans text-[1.125rem] lg:text-right">{r.city}, {r.type.toLowerCase()}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-linen">
        <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
          <h2 className="text-heading">How we hire</h2>
          <ol className="max-w-[38rem] list-decimal space-y-4 pl-6 marker:font-sans marker:text-madder">
            <li>A partner reads your application. You hear back within ten working days, either way.</li>
            <li>One conversation about work you have done, with the person you would report to.</li>
            <li>A paid half-day on a real problem, with the names removed.</li>
            <li>A decision within a week, with the reasons.</li>
          </ol>
        </div>
      </section>
    </>
  )
}

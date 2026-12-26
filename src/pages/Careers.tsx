import { useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router'
import { checkEmail, ConceptNote, Done, Field, settle, text, type Errors } from '../components/Form'
import { PageHead } from '../components/PageHead'
import { roles, type Role } from '../content'
import { NotFound } from './NotFound'

export function Careers() {
  return (
    <>
      <PageHead title="Work where the partners do the work">
        <p>You will sit in the meetings, hold the pen and hear the client’s answer for yourself. In return we expect care, candour and a tidy model.</p>
      </PageHead>
      <section className="wrap pb-28">
        <h2 className="text-heading">Open roles</h2>
        <ul className="mt-8 space-y-4">
          {roles.map((r) => (
            <li key={r.slug}>
              <Link to={`/careers/${r.slug}`} className="group grid gap-x-12 gap-y-3 border-l-4 border-madder bg-white p-7 hover:border-weld sm:p-9 lg:grid-cols-[1.3fr_1fr] lg:items-center">
                <span>
                  <span className="block font-sans text-sub font-medium decoration-weld decoration-[3px] underline-offset-[6px] group-hover:underline sm:text-[2rem]">{r.title}</span>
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

function Application({ role }: { role: Role }) {
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState<string | null>(null)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const failed = settle(e, {
      name: text(data, 'name') ? '' : 'Enter your name, or an invented one.',
      email: checkEmail(text(data, 'email')),
      answer: text(data, 'answer') ? '' : 'Write a sentence or two about work you are proud of.',
    })
    setErrors(failed ?? {})
    if (!failed) setSent(text(data, 'name'))
  }

  if (sent !== null)
    return (
      <Done title={`Thank you, ${sent}`}>
        <p>On a live site, your application for {role.title} would now be with the {role.city} office, and you would have a confirmation by email.</p>
        <p><button type="button" className="link min-h-11 font-medium text-madder" onClick={() => setSent(null)}>Fill in the form again</button></p>
      </Done>
    )
  return (
    <form noValidate onSubmit={submit} className="space-y-7">
      <ConceptNote>This form is a demonstration. Nothing you type or attach leaves your browser.</ConceptNote>
      <Field name="name" label="Your name" autoComplete="name" error={errors.name} />
      <Field name="email" label="Email address" type="email" autoComplete="email" error={errors.email} />
      <Field name="answer" label="What piece of work are you proud of, and why?" rows={5} error={errors.answer} />
      <Field name="cv" label="CV (optional)" type="file" hint="You can leave this empty." />
      <button className="btn bg-madder text-white hover:bg-vat">Send application</button>
    </form>
  )
}

export function RolePage() {
  const { slug } = useParams()
  const role = roles.find((r) => r.slug === slug)
  if (!role) return <NotFound />
  const lists = [
    ['What you will do', role.doing],
    ['What you will bring', role.bringing],
  ] as const
  return (
    <>
      <PageHead title={role.title}>
        <p>{role.summary}</p>
        <p className="mt-3 font-sans text-[1.125rem] text-ink">{role.city}, {role.type.toLowerCase()}</p>
      </PageHead>
      <section className="bg-white">
        <div className="wrap section grid gap-x-16 gap-y-12 md:grid-cols-2">
          {lists.map(([title, items]) => (
            <div key={title}>
              <h2 className="text-heading">{title}</h2>
              <ul className="mt-6 max-w-[32rem] list-disc space-y-3 pl-5 marker:text-madder">{items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-heading">Apply</h2>
          <p className="mt-4 max-w-sm text-slate">Three questions and a CV. No cover letter.</p>
          <p className="mt-6"><Link to="/careers" className="link text-madder">See all open roles</Link></p>
        </div>
        <Application key={role.slug} role={role} />
      </section>
    </>
  )
}

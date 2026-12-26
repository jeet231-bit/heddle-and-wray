import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { ConceptNote, Field, settle, type Errors } from '../components/Form'
import { PageHead } from '../components/PageHead'
import { insights as originals } from '../content'
import { clearEdit, saveEdit, useInsights, type Edit } from '../lib/insightStore'

const SESSION = 'heddle-wray:admin'

function SignIn({ onDone }: { onDone: () => void }) {
  return (
    <>
      <PageHead title="Edit your own site">
        <p>A demonstration of the editor a client would get. Change an article here and see it change on the site.</p>
      </PageHead>
      <form
        className="wrap pb-28"
        onSubmit={(e) => {
          e.preventDefault()
          onDone()
        }}
      >
        <div className="max-w-lg space-y-7">
          <ConceptNote>This sign-in is pretend. Type anything, or nothing. Please do not use a real password.</ConceptNote>
          <Field name="user" label="User name" autoComplete="off" />
          <Field name="pass" label="Password" type="password" autoComplete="off" />
          <button className="btn bg-madder text-white hover:bg-vat">Sign in to the demo</button>
        </div>
      </form>
    </>
  )
}

const pickEdit = ({ title, summary, body }: Edit): Edit => ({ title, summary, body })

function Editor({ slug }: { slug: string }) {
  const insight = useInsights().find((i) => i.slug === slug)!
  const [draft, setDraft] = useState<Edit>(() => pickEdit(insight))
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState('')
  const dirty = draft.title !== insight.title || draft.summary !== insight.summary || draft.body !== insight.body

  const save = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const clean: Edit = { title: draft.title.trim(), summary: draft.summary.trim(), body: draft.body.trim() }
    const failed = settle(e, {
      title: clean.title ? '' : 'An article needs a title.',
      summary: clean.summary ? '' : 'Write a one-sentence summary.',
      body: clean.body ? '' : 'An article needs some text.',
    })
    setErrors(failed ?? {})
    if (failed) return setStatus('')
    const ok = saveEdit(slug, clean)
    if (ok) setDraft(clean)
    setStatus(ok ? 'Saved in this browser.' : 'Not saved. This browser is blocking storage, which often happens in private windows.')
  }

  const reset = () => {
    const ok = clearEdit(slug)
    if (ok) setDraft(pickEdit(originals.find((i) => i.slug === slug)!))
    setErrors({})
    setStatus(ok ? 'The original article is back.' : 'Not reset. This browser is blocking storage.')
  }

  const change = (name: keyof Edit) => (value: string) => {
    setDraft((d) => ({ ...d, [name]: value }))
    setStatus('')
  }

  return (
    <form noValidate onSubmit={save} className="space-y-7">
      <Field name="title" label="Title" value={draft.title} onChange={change('title')} error={errors.title} />
      <Field name="summary" label="Summary" rows={3} value={draft.summary} onChange={change('summary')} error={errors.summary} />
      <Field name="body" label="Text" rows={16} hint="Leave an empty line between paragraphs. Start a line with ## for a subheading." value={draft.body} onChange={change('body')} error={errors.body} />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <button className="btn bg-madder text-white hover:bg-vat">Save changes</button>
        <Link to={`/insights/${slug}`} className="link font-sans text-[1.125rem] font-medium text-madder">View article</Link>
        {insight.edited && <button type="button" onClick={reset} className="link min-h-11 text-[1.125rem] font-medium text-madder">Reset to original</button>}
      </div>
      <p role="status" className="min-h-7 font-sans text-[1.125rem] font-medium">{status || (dirty ? 'You have unsaved changes.' : '')}</p>
    </form>
  )
}

export function Admin() {
  const insights = useInsights()
  const [signedIn, setSignedIn] = useState(false)
  const [slug, setSlug] = useState(insights[0].slug)

  useEffect(() => {
    try {
      setSignedIn(sessionStorage.getItem(SESSION) === '1')
    } catch {
      // Storage is blocked: ask for the pretend sign-in each time.
    }
  }, [])

  const remember = (on: boolean) => {
    setSignedIn(on)
    try {
      if (on) sessionStorage.setItem(SESSION, '1')
      else sessionStorage.removeItem(SESSION)
    } catch {
      // As above.
    }
    window.scrollTo(0, 0)
    document.getElementById('main')?.focus({ preventScroll: true })
  }

  if (!signedIn) return <SignIn onDone={() => remember(true)} />
  return (
    <>
      <div className="wrap flex flex-wrap items-end justify-between gap-6 pt-14 pb-10">
        <h1 className="text-heading">Edit insights</h1>
        <button type="button" className="link min-h-11 text-[1.125rem] font-medium text-madder" onClick={() => remember(false)}>Sign out of the demo</button>
      </div>
      <section className="wrap grid gap-x-14 gap-y-10 pb-28 lg:grid-cols-[1fr_2fr]">
        <div>
          <ConceptNote>This editor is a concept. Changes are saved in this browser only, so nobody else sees them.</ConceptNote>
          <h2 className="mt-9 text-sub">Articles</h2>
          <ul className="mt-3 space-y-2">
            {insights.map((i) => (
              <li key={i.slug}>
                <button type="button" aria-pressed={i.slug === slug} onClick={() => setSlug(i.slug)} className="w-full border-l-4 border-transparent bg-white px-4 py-3 text-left text-[1.125rem] leading-snug hover:border-madder aria-pressed:border-weld aria-pressed:bg-vat aria-pressed:text-white">
                  {i.title}{i.edited && ' (edited)'}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <Editor key={slug} slug={slug} />
      </section>
    </>
  )
}

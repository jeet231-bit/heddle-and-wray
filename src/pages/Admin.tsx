import { useCallback, useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { Link, useNavigate } from 'react-router'
import { ArticleBody } from '../components/ArticleBody'
import { ConceptNote, Field, settle, type Errors } from '../components/Form'
import { Swap } from '../components/Motion'
import { PageHead } from '../components/PageHead'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle, AlertDialogTrigger,
} from '../components/ui/alert-dialog'
import { Button } from '../components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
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
          <Button>Sign in to the demo</Button>
        </div>
      </form>
    </>
  )
}

const pickEdit = ({ title, summary, body }: Edit): Edit => ({ title, summary, body })

function ResetButton({ onReset }: { onReset: () => void }) {
  const done = useRef(false)
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild><Button type="button" variant="link">Reset to original</Button></AlertDialogTrigger>
      <AlertDialogContent
        onCloseAutoFocus={(e) => {
          // The reset button disappears once it has done its job, so move to the first field.
          if (!done.current) return
          e.preventDefault()
          document.getElementById('title')?.focus()
        }}
      >
        <AlertDialogTitle>Put the original back?</AlertDialogTitle>
        <AlertDialogDescription>Your edited version of this article will be deleted from this browser. You cannot undo this.</AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep my version</AlertDialogCancel>
          <AlertDialogAction onClick={() => { done.current = true; onReset() }}>Put it back</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

type Leave = (action: () => void) => void

function Editor({ slug, onDirty, leave }: { slug: string; onDirty: (dirty: boolean) => void; leave: Leave }) {
  const insight = useInsights().find((i) => i.slug === slug)!
  const navigate = useNavigate()
  const [draft, setDraft] = useState<Edit>(() => pickEdit(insight))
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState('')
  const [view, setView] = useState('write')
  const dirty = draft.title !== insight.title || draft.summary !== insight.summary || draft.body !== insight.body

  useEffect(() => {
    onDirty(dirty)
    return () => onDirty(false)
  }, [dirty, onDirty])

  const save = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const clean: Edit = { title: draft.title.trim(), summary: draft.summary.trim(), body: draft.body.trim() }
    // The fields have to be on screen before one of them can take focus.
    if (!clean.title || !clean.summary || !clean.body) flushSync(() => setView('write'))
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
    setView('write')
    setStatus(ok ? 'The original article is back.' : 'Not reset. This browser is blocking storage.')
  }

  const change = (name: keyof Edit) => (value: string) => {
    setDraft((d) => ({ ...d, [name]: value }))
    setStatus('')
  }

  const viewArticle = (e: MouseEvent) => {
    if (!dirty || e.ctrlKey || e.metaKey || e.shiftKey) return
    e.preventDefault()
    leave(() => navigate(`/insights/${slug}`))
  }

  return (
    <form noValidate onSubmit={save}>
      <Tabs value={view} onValueChange={setView}>
        <TabsList aria-label="Write or preview">
          <TabsTrigger value="write">Write</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>
        <TabsContent value="write" forceMount className="mt-7 space-y-7">
          <Field name="title" label="Title" value={draft.title} onChange={change('title')} error={errors.title} />
          <Field name="summary" label="Summary" rows={3} value={draft.summary} onChange={change('summary')} error={errors.summary} />
          <Field name="body" label="Text" rows={16} hint="Leave an empty line between paragraphs. Start a line with ## for a subheading." value={draft.body} onChange={change('body')} error={errors.body} />
        </TabsContent>
        <TabsContent value="preview" className="mt-7 bg-card p-7 break-words sm:p-10">
          <p className="max-w-[19ch] font-sans text-title font-medium tracking-[-0.018em]">{draft.title || 'No title yet'}</p>
          <p className="mt-6 mb-10 text-lede text-muted-foreground">{draft.summary}</p>
          <ArticleBody text={draft.body} />
        </TabsContent>
      </Tabs>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Button>Save changes</Button>
        <Button variant="link" asChild><Link to={`/insights/${slug}`} onClick={viewArticle}>View article</Link></Button>
        {insight.edited && <ResetButton onReset={reset} />}
      </div>
      <p role="status" className="mt-7 min-h-7 font-sans text-[1.125rem] font-medium">{status || (dirty ? 'You have unsaved changes.' : '')}</p>
    </form>
  )
}

function Workspace({ onSignOut }: { onSignOut: () => void }) {
  const insights = useInsights()
  const [slug, setSlug] = useState(insights[0].slug)
  const dirty = useRef(false)
  const onDirty = useCallback((d: boolean) => { dirty.current = d }, [])
  const [asking, setAsking] = useState(false)
  const next = useRef<() => void>(() => {})

  /** Runs the action now, or asks first if it would lose unsaved changes. */
  const leave: Leave = (action) => {
    if (!dirty.current) return action()
    next.current = action
    setAsking(true)
  }

  return (
    <>
      <div className="wrap flex flex-wrap items-end justify-between gap-6 pt-14 pb-10">
        <h1 className="text-heading">Edit insights</h1>
        <Button type="button" variant="link" onClick={() => leave(onSignOut)}>Sign out of the demo</Button>
      </div>
      <Tabs orientation="vertical" activationMode="manual" value={slug} onValueChange={(v) => leave(() => setSlug(v))} className="wrap grid gap-x-14 gap-y-10 pb-28 lg:grid-cols-[1fr_2fr]">
        <div>
          <ConceptNote>This editor is a concept. Changes are saved in this browser only, so nobody else sees them.</ConceptNote>
          <h2 id="articles" className="mt-9 mb-3 text-sub">Articles</h2>
          <TabsList aria-labelledby="articles">
            {insights.map((i) => (
              <TabsTrigger key={i.slug} value={i.slug} className="border-l-4 border-transparent py-3 text-left text-[1.125rem] font-normal data-[state=active]:border-weld data-[state=active]:bg-vat">
                {i.title}{i.edited && ' (edited)'}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <div className="min-w-0">
          {insights.map((i) => (
            <TabsContent key={i.slug} value={i.slug} forceMount>
              {i.slug === slug && <Editor slug={slug} onDirty={onDirty} leave={leave} />}
            </TabsContent>
          ))}
        </div>
      </Tabs>
      <AlertDialog open={asking} onOpenChange={setAsking}>
        <AlertDialogContent>
          <AlertDialogTitle>Leave without saving?</AlertDialogTitle>
          <AlertDialogDescription>The changes you have made to this article since you last saved will be lost.</AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep editing</AlertDialogCancel>
            <AlertDialogAction onClick={() => next.current()}>Discard changes</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

export function Admin() {
  const [signedIn, setSignedIn] = useState(false)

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

  return <Swap id={signedIn ? 'in' : 'out'}>{signedIn ? <Workspace onSignOut={() => remember(false)} /> : <SignIn onDone={() => remember(true)} />}</Swap>
}

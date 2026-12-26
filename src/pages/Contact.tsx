import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import { checkEmail, ConceptNote, Done, Field, FieldError, settle, text, type Errors } from '../components/Form'
import { Swap } from '../components/Motion'
import { PageHead } from '../components/PageHead'
import { Portrait } from '../components/Portrait'
import { Button } from '../components/ui/button'
import { Label } from '../components/ui/label'
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group'
import { areaBySlug, personBySlug, practiceAreas, site } from '../content'
import { useHydrated } from '../lib/time'

export function Contact() {
  const [params] = useSearchParams()
  const hydrated = useHydrated()
  const [picked, setPicked] = useState<string | null>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState<string | null>(null)
  const area = areaBySlug(picked ?? (hydrated ? (params.get('area') ?? '') : ''))
  const lead = area && personBySlug(area.lead)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const failed = settle(e, {
      area: area ? '' : 'Choose the area closest to your question.',
      name: text(data, 'name') ? '' : 'Enter your name, or an invented one.',
      email: checkEmail(text(data, 'email')),
      message: text(data, 'message') ? '' : 'Tell us in a sentence what you are deciding.',
    })
    setErrors(failed ?? {})
    if (!failed) setSent(text(data, 'name'))
  }

  return (
    <>
      <PageHead title="Tell us what you are deciding">
        <p>Your enquiry goes straight to the partner who would do the work.</p>
      </PageHead>
      <section className="wrap grid gap-x-20 gap-y-14 pb-28 lg:grid-cols-[1.5fr_1fr]">
        {sent !== null && area && lead ? (
          <Done title={`Thank you, ${sent}`}>
            <p>On a live site, your {area.name.toLowerCase()} enquiry would now be with {lead.name} in {lead.city}, and you would have a reply within two working days.</p>
            <p><Button type="button" variant="link" onClick={() => setSent(null)}>Write another enquiry</Button></p>
          </Done>
        ) : (
          <form noValidate onSubmit={submit} className="space-y-8">
            <ConceptNote>This form is a demonstration. Nothing you type leaves your browser.</ConceptNote>
            <div>
              <p id="area-label" className="font-sans text-[1.125rem] font-medium">What is it about?</p>
              <RadioGroup
                id="area-choices"
                name="area"
                aria-labelledby="area-label"
                aria-describedby={errors.area ? 'area-error' : undefined}
                value={area?.slug ?? ''}
                onValueChange={(slug) => {
                  setPicked(slug)
                  setErrors(({ area: _fixed, ...rest }) => rest)
                }}
                className="mt-3 sm:grid-cols-2"
              >
                {practiceAreas.map((a) => (
                  <Label key={a.slug} className="flex min-h-14 cursor-pointer items-center gap-3 border border-input bg-card px-4 font-normal transition-colors duration-150 has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary has-data-[state=checked]:text-primary-foreground has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-primary">
                    <RadioGroupItem value={a.slug} className="outline-none" />
                    {a.name}
                  </Label>
                ))}
              </RadioGroup>
              <FieldError name="area" error={errors.area} />
            </div>
            <Field name="name" label="Your name" autoComplete="name" error={errors.name} />
            <Field name="email" label="Email address" type="email" autoComplete="email" error={errors.email} />
            <Field name="company" label="Company (optional)" autoComplete="organization" />
            <Field name="message" label="What are you deciding?" hint="Two or three sentences are plenty." rows={6} error={errors.message} />
            <Button>Send enquiry</Button>
          </form>
        )}
        <aside>
          <h2 className="text-sub">Who will read it</h2>
          <div aria-live="polite" className="mt-5">
            <Swap id={lead?.slug ?? 'none'}>
            {area && lead ? (
              <>
                <div className="w-44"><Portrait slug={lead.slug} /></div>
                <p className="mt-4 font-sans text-[1.25rem] font-medium">{lead.name}</p>
                <p className="font-sans text-[1.0625rem] text-slate">{lead.role}, {lead.city}</p>
              </>
            ) : (
              <p className="max-w-xs text-slate">Choose a practice area and we will show you the partner who receives it.</p>
            )}
            </Swap>
          </div>
          <p className="mt-10 font-sans text-[1.0625rem] text-slate">Or write to<br /><span className="text-ink">{site.email}</span><br />(an invented address)</p>
        </aside>
      </section>
    </>
  )
}

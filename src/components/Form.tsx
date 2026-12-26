import { useEffect, useRef, type ChangeEvent, type FormEvent, type ReactNode } from 'react'

export type Errors = Record<string, string>

export function Field({ name, label, error, hint, type = 'text', rows, autoComplete, value, onChange }: {
  name: string
  label: string
  error?: string
  hint?: string
  type?: string
  /** Set to make this a multi-line field. */
  rows?: number
  autoComplete?: string
  value?: string
  onChange?: (value: string) => void
}) {
  const props = {
    id: name,
    name,
    autoComplete,
    value,
    onChange: onChange && ((e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value)),
    className: 'field',
    'aria-invalid': error ? true : undefined,
    'aria-describedby': [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(' ') || undefined,
  }
  return (
    <div>
      <label htmlFor={name} className="block text-[1.125rem] font-medium">{label}</label>
      {hint && <p id={`${name}-hint`} className="font-sans text-[1rem] leading-snug text-slate">{hint}</p>}
      <div className="mt-2">{rows ? <textarea rows={rows} {...props} /> : <input type={type} {...props} />}</div>
      <FieldError name={name} error={error} />
    </div>
  )
}

export const FieldError = ({ name, error }: { name: string; error?: string }) =>
  error ? <p id={`${name}-error`} className="mt-2 font-sans text-[1.0625rem] font-medium text-madder">{error}</p> : null

export const text = (data: FormData, name: string) => String(data.get(name) ?? '').trim()

export function checkEmail(value: string) {
  if (!value) return 'Enter an email address. A made-up one is fine.'
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Enter an email address in the form name@company.com.'
}

/** Returns only the real errors, or null if there are none, and moves focus to the first field that needs attention. */
export function settle(event: FormEvent<HTMLFormElement>, checks: Errors): Errors | null {
  const errors = Object.fromEntries(Object.entries(checks).filter(([, v]) => v))
  const first = Object.keys(errors)[0]
  if (!first) return null
  const target = event.currentTarget.elements.namedItem(first)
  const el = target instanceof RadioNodeList ? target[0] : target
  if (el instanceof HTMLElement) el.focus()
  return errors
}

export function ConceptNote({ children }: { children: ReactNode }) {
  return <p className="border-l-4 border-weld py-1 pl-4 font-sans text-[1.0625rem] leading-snug">{children}</p>
}

export function Done({ title, children }: { title: string; children: ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    heading.current?.scrollIntoView({ block: 'center' })
  }, [])
  return (
    <div className="self-start border-l-4 border-weld bg-white p-7 sm:p-10">
      <h2 ref={heading} tabIndex={-1} className="text-heading break-words">{title}</h2>
      <p className="mt-4 text-lede">This is a concept, so nothing was sent or charged.</p>
      <div className="mt-6 space-y-4">{children}</div>
    </div>
  )
}

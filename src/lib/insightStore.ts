import { useMemo, useSyncExternalStore } from 'react'
import { insights, type Insight } from '../content'

/** Edits made in the admin demo. They are kept in this browser's localStorage and nowhere else. */
export type Edit = Pick<Insight, 'title' | 'summary' | 'body'>
type Edits = Record<string, Edit>

const KEY = 'heddle-wray:insight-edits'
const listeners = new Set<() => void>()
const none: Edits = {}
let cache: { raw: string | null; edits: Edits } = { raw: null, edits: none }

const isEdit = (v: unknown): v is Edit =>
  !!v && typeof v === 'object' && (['title', 'summary', 'body'] as const).every((k) => typeof (v as Edit)[k] === 'string')

function read(): Edits {
  let raw: string | null = null
  try {
    raw = localStorage.getItem(KEY)
  } catch {
    return cache.edits
  }
  if (raw === cache.raw) return cache.edits
  let edits = none
  try {
    const parsed: unknown = JSON.parse(raw ?? '{}')
    if (parsed && typeof parsed === 'object') edits = Object.fromEntries(Object.entries(parsed).filter(([, v]) => isEdit(v)))
  } catch {
    // Unreadable data: show the original articles.
  }
  cache = { raw, edits }
  return edits
}

function write(edits: Edits): boolean {
  try {
    if (Object.keys(edits).length) localStorage.setItem(KEY, JSON.stringify(edits))
    else localStorage.removeItem(KEY)
  } catch {
    return false
  }
  listeners.forEach((l) => l())
  return true
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export const saveEdit = (slug: string, edit: Edit) => write({ ...read(), [slug]: edit })

export function clearEdit(slug: string) {
  const { [slug]: _removed, ...rest } = read()
  return write(rest)
}

/** The articles with any local edits applied. */
export function useInsights(): (Insight & { edited: boolean })[] {
  const edits = useSyncExternalStore(subscribe, read, () => none)
  return useMemo(() => insights.map((i) => ({ ...i, ...edits[i.slug], edited: i.slug in edits })), [edits])
}

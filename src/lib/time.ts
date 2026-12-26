import { useEffect, useState, useSyncExternalStore } from 'react'
import type { Office } from '../content'

const never = () => () => {}
/** False while the page is still the pre-rendered HTML, true once React is running in the browser. */
export const useHydrated = () => useSyncExternalStore(never, () => true, () => false)

/** The current time, updated on each minute. Null in the pre-rendered HTML. */
export function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    let timer = 0
    const tick = () => {
      setNow(new Date())
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 20)
    }
    tick()
    return () => clearTimeout(timer)
  }, [])
  return now
}

const formatters = new Map<string, Intl.DateTimeFormat>()

export function localParts(now: Date, timeZone: string) {
  let f = formatters.get(timeZone)
  if (!f) {
    f = new Intl.DateTimeFormat('en-GB', { timeZone, weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    formatters.set(timeZone, f)
  }
  const parts = f.formatToParts(now)
  const get = (type: string) => parts.find((p) => p.type === type)!.value
  return {
    weekday: get('weekday'),
    time: `${get('hour')}:${get('minute')}`,
    decimal: Number(get('hour')) + Number(get('minute')) / 60,
  }
}

/** 9.5 becomes "09:30". Hours past midnight wrap round. */
export const clock = (h: number) => {
  const total = Math.round((((h % 24) + 24) % 24) * 60)
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

/** Hours ahead of UTC right now, so daylight saving in New York is always right. */
export function utcOffset(now: Date, timeZone: string) {
  const utc = now.getUTCHours() + now.getUTCMinutes() / 60
  const diff = localParts(now, timeZone).decimal - utc
  return Math.round((((diff + 36) % 24) - 12) * 4) / 4
}

export function officeStatus(now: Date, office: Office) {
  const { weekday, decimal } = localParts(now, office.timeZone)
  const weekend = weekday === 'Saturday' || weekday === 'Sunday'
  if (!weekend && decimal >= office.opens && decimal < office.closes) return { open: true, text: `Open until ${clock(office.closes)}` }
  const monday = weekend || (weekday === 'Friday' && decimal >= office.closes)
  const day = monday ? 'on Monday' : decimal < office.opens ? 'today' : 'tomorrow'
  return { open: false, text: `Closed, opens ${day} at ${clock(office.opens)}` }
}

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso))

/**
 * Short South African dates such as "5 Oct" and "5 Oct, 08:14".
 *
 * Built by hand from Intl's parts rather than Intl's finished string:
 * browsers format en-ZA as "05 Oct" or "5 Sept" depending on version, and
 * the design always shows "5 Oct".
 */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

interface Parts {
  year: number
  month: number
  day: number
  hour: string
  minute: string
}

function partsOf(value: Date | string, timeZone?: string): Parts {
  const date = typeof value === 'string' ? new Date(value) : value
  const parts = new Intl.DateTimeFormat('en-ZA', {
    timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '0'
  return {
    year: Number(get('year')),
    month: Number(get('month')),
    day: Number(get('day')),
    hour: get('hour').padStart(2, '0'),
    minute: get('minute').padStart(2, '0'),
  }
}

/** "5 Oct". Uses the browser's timezone unless one is given. */
export function formatDayMonth(value: Date | string, timeZone?: string): string {
  const { day, month } = partsOf(value, timeZone)
  return `${day} ${MONTHS[month - 1] ?? ''}`
}

/** "5 Oct, 08:14" */
export function formatDayMonthTime(value: Date | string, timeZone?: string): string {
  const { day, month, hour, minute } = partsOf(value, timeZone)
  return `${day} ${MONTHS[month - 1] ?? ''}, ${hour}:${minute}`
}

/** "08:14" */
export function formatTime(value: Date | string, timeZone?: string): string {
  const { hour, minute } = partsOf(value, timeZone)
  return `${hour}:${minute}`
}

/** "2026-10-01" (a calendar date, no time) -> "1 Oct" */
export function formatIsoDate(iso: string): string {
  const [, month = 1, day = 1] = iso.split('-').map(Number)
  return `${day} ${MONTHS[month - 1] ?? ''}`
}

/** "2026-10-01" -> "Oct" */
export function formatIsoMonth(iso: string): string {
  return MONTHS[Number(iso.slice(5, 7)) - 1] ?? ''
}

/** Today's calendar date in a timezone, as "2026-10-27". */
export function isoDateInZone(value: Date, timeZone: string): string {
  const { year, month, day } = partsOf(value, timeZone)
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

/** "2026-10-27" plus a number of days (negative goes back). */
export function addDaysToIso(iso: string, days: number): string {
  const date = new Date(`${iso}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

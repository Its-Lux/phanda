/**
 * Dates for the dashboard, always in the store's own timezone, as plain
 * "YYYY-MM-DD" strings. The reporting functions count a sale on the day it
 * was confirmed in the store's timezone, so these must match.
 */

export interface DateRange {
  from: string
  to: string
}

/** Today's date in a timezone, as "2026-10-27". */
export function dateInZone(date: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date)
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? '01'
  return `${get('year')}-${get('month')}-${get('day')}`
}

function toUtc(iso: string): Date {
  return new Date(`${iso}T00:00:00Z`)
}

function toIso(date: Date): string {
  return date.toISOString().slice(0, 10)
}

export function addDays(iso: string, days: number): string {
  const date = toUtc(iso)
  date.setUTCDate(date.getUTCDate() + days)
  return toIso(date)
}

export function daysBetween(from: string, to: string): number {
  return Math.round((toUtc(to).getTime() - toUtc(from).getTime()) / 86_400_000)
}

function daysInMonth(year: number, monthIndex: number): number {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate()
}

/** 1 Oct to today, compared with 1 Sep to the same day (or the month's last day). */
export function monthToDate(today: string): { current: DateRange; previous: DateRange } {
  const [year = 2000, month = 1, day = 1] = today.split('-').map(Number)
  const prevYear = month === 1 ? year - 1 : year
  const prevMonthIndex = month === 1 ? 11 : month - 2
  const prevDay = Math.min(day, daysInMonth(prevYear, prevMonthIndex))
  const pad = (value: number) => String(value).padStart(2, '0')
  return {
    current: { from: `${year}-${pad(month)}-01`, to: today },
    previous: {
      from: `${prevYear}-${pad(prevMonthIndex + 1)}-01`,
      to: `${prevYear}-${pad(prevMonthIndex + 1)}-${pad(prevDay)}`,
    },
  }
}

export type TrendGrouping = 'day' | 'week' | 'month'

/**
 * The sales trend's two periods: this month by day, the last 12 weeks by
 * week, or the last 12 months by month, each compared with the period of
 * the same length just before it.
 */
export function trendRanges(
  today: string,
  grouping: TrendGrouping,
): { current: DateRange; previous: DateRange } {
  if (grouping === 'day') return monthToDate(today)
  const current: DateRange =
    grouping === 'week'
      ? { from: addDays(today, -83), to: today }
      : { from: `${Number(today.slice(0, 4)) - 1}${today.slice(4, 7)}-01`, to: today }
  const length = daysBetween(current.from, current.to) + 1
  return {
    current,
    previous: { from: addDays(current.from, -length), to: addDays(current.from, -1) },
  }
}

// Spelled out rather than taken from Intl: browsers disagree on "Sep" or
// "Sept" and on "1" or "01", and the design uses "1 Oct".
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "2026-10-01" -> "1 Oct" */
export function shortDate(iso: string): string {
  const [, month = 1, day = 1] = iso.split('-').map(Number)
  return `${day} ${MONTHS[month - 1] ?? ''}`
}

/** "2026-10-01" -> "Oct" */
export function shortMonth(iso: string): string {
  return MONTHS[Number(iso.slice(5, 7)) - 1] ?? ''
}

/** "1 Oct - 27 Oct 2026" (with an en dash) */
export function formatRange(range: DateRange): string {
  return `${shortDate(range.from)} \u2013 ${shortDate(range.to)} ${range.to.slice(0, 4)}`
}

/** Percentage change, rounded; null when there is nothing to compare with. */
export function percentChange(current: number, previous: number): number | null {
  if (previous === 0) return null
  return Math.round(((current - previous) / previous) * 100)
}

/** "Good morning" etc. for the hour in the store's own timezone. */
export function greetingFor(date: Date, timeZone: string): string {
  const hour = Number(
    new Intl.DateTimeFormat('en-ZA', { hour: 'numeric', hourCycle: 'h23', timeZone }).format(date),
  )
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

/** "Tuesday 27 October", in the store's timezone. */
export function longDate(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-ZA', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone,
  }).format(date)
}

/**
 * Every period start in a range, matching Postgres date_trunc: days, weeks
 * starting on Monday, and months starting on the 1st. Used to fill in
 * periods with no sales, which the report leaves out.
 */
export function periodStarts(range: DateRange, grouping: TrendGrouping): string[] {
  const starts: string[] = []
  let cursor = range.from
  if (grouping === 'week') {
    const weekday = (toUtc(cursor).getUTCDay() + 6) % 7 // Monday = 0
    cursor = addDays(cursor, -weekday)
  } else if (grouping === 'month') {
    cursor = `${cursor.slice(0, 7)}-01`
  }
  while (cursor <= range.to) {
    starts.push(cursor)
    if (grouping === 'day') cursor = addDays(cursor, 1)
    else if (grouping === 'week') cursor = addDays(cursor, 7)
    else {
      const [year = 2000, month = 1] = cursor.split('-').map(Number)
      cursor =
        month === 12 ? `${year + 1}-01-01` : `${year}-${String(month + 1).padStart(2, '0')}-01`
    }
  }
  return starts
}

/** One value per period start, with 0 for periods that had no sales. */
export function fillSeries(
  points: { periodStart: string; netSalesCents: number }[],
  starts: string[],
): number[] {
  const byStart = new Map(
    points.map((point) => [point.periodStart.slice(0, 10), point.netSalesCents]),
  )
  return starts.map((start) => byStart.get(start) ?? 0)
}

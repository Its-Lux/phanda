import { addDaysToIso, formatIsoDate } from '@/shared/lib/dates'

import type { DateRange, Grouping, RangePreset } from '../types'

export const PRESET_LABELS: Record<RangePreset, string> = {
  today: 'Today',
  last7: 'Last 7 days',
  'this-month': 'This month',
  'last-month': 'Last month',
  'vat-period': 'VAT period',
  'tax-year': 'Tax year to date',
  custom: 'Custom',
}

const pad = (value: number) => String(value).padStart(2, '0')

function lastDayOfMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate()
}

/**
 * The dates a preset covers, from "today" in the store's timezone. VAT
 * periods are the two-month periods most small businesses file for
 * (Jan-Feb, Mar-Apr ... Nov-Dec); the tax year starts on 1 March.
 */
export function presetRange(preset: Exclude<RangePreset, 'custom'>, today: string): DateRange {
  const [year = 2000, month = 1] = today.split('-').map(Number)
  switch (preset) {
    case 'today':
      return { from: today, to: today }
    case 'last7':
      return { from: addDaysToIso(today, -6), to: today }
    case 'this-month':
      return { from: `${year}-${pad(month)}-01`, to: today }
    case 'last-month': {
      const prevYear = month === 1 ? year - 1 : year
      const prevMonth = month === 1 ? 12 : month - 1
      return {
        from: `${prevYear}-${pad(prevMonth)}-01`,
        to: `${prevYear}-${pad(prevMonth)}-${pad(lastDayOfMonth(prevYear, prevMonth))}`,
      }
    }
    case 'vat-period': {
      const startMonth = month % 2 === 0 ? month - 1 : month
      const end = `${year}-${pad(startMonth + 1)}-${pad(lastDayOfMonth(year, startMonth + 1))}`
      return { from: `${year}-${pad(startMonth)}-01`, to: end < today ? end : today }
    }
    case 'tax-year': {
      const startYear = month >= 3 ? year : year - 1
      return { from: `${startYear}-03-01`, to: today }
    }
  }
}

/** Days in a range, counting both ends. */
export function rangeLength(range: DateRange): number {
  const ms =
    new Date(`${range.to}T00:00:00Z`).getTime() - new Date(`${range.from}T00:00:00Z`).getTime()
  return Math.round(ms / 86_400_000) + 1
}

/** A sensible grouping for the range's length, when none is chosen. */
export function defaultGrouping(range: DateRange): Grouping {
  const days = rangeLength(range)
  if (days <= 14) return 'day'
  if (days <= 92) return 'week'
  return 'month'
}

/** "1 Sep - 31 Oct 2026" (with an en dash) */
export function formatRangeLabel(range: DateRange): string {
  return `${formatIsoDate(range.from)} \u2013 ${formatIsoDate(range.to)} ${range.to.slice(0, 4)}`
}

/** The label for one row: "5 Oct", "1 Sep - 7 Sep" or "Sep 2026". */
export function periodLabel(periodStart: string, grouping: Grouping): string {
  const start = periodStart.slice(0, 10)
  if (grouping === 'day') return formatIsoDate(start)
  if (grouping === 'week')
    return `${formatIsoDate(start)} \u2013 ${formatIsoDate(addDaysToIso(start, 6))}`
  return `${formatIsoDate(start).split(' ')[1] ?? ''} ${start.slice(0, 4)}`
}

/** "Standard 15%", "Zero-rated 0%" or "8%". */
export function rateLabel(rateBps: number): string {
  if (rateBps === 1500) return 'Standard 15%'
  if (rateBps === 0) return 'Zero-rated 0%'
  return `${rateBps / 100}%`
}

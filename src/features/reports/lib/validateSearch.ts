import type { Grouping, RangePreset, ReportTab, ReportsSearch } from '../types'

const TABS: readonly ReportTab[] = ['sales', 'vat', 'items']
const PRESETS: readonly RangePreset[] = [
  'today',
  'last7',
  'this-month',
  'last-month',
  'vat-period',
  'tax-year',
  'custom',
]
const GROUPS: readonly Grouping[] = ['day', 'week', 'month']
const DATE = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/

function isRealDate(value: string): boolean {
  return DATE.test(value) && new Date(`${value}T00:00:00Z`).toISOString().startsWith(value)
}

/** Keeps only valid values. A custom range needs both dates, in order, at most a year apart. */
export function validateReportsSearch(search: Record<string, unknown>): ReportsSearch {
  const result: ReportsSearch = {}
  if (
    typeof search.tab === 'string' &&
    (TABS as readonly string[]).includes(search.tab) &&
    search.tab !== 'sales'
  ) {
    result.tab = search.tab as ReportTab
  }
  if (typeof search.group === 'string' && (GROUPS as readonly string[]).includes(search.group)) {
    result.group = search.group as Grouping
  }
  if (typeof search.range === 'string' && (PRESETS as readonly string[]).includes(search.range)) {
    const range = search.range as RangePreset
    if (range !== 'custom') {
      if (range !== 'this-month') result.range = range
    } else if (
      typeof search.from === 'string' &&
      typeof search.to === 'string' &&
      isRealDate(search.from) &&
      isRealDate(search.to) &&
      search.from <= search.to
    ) {
      const days =
        (new Date(`${search.to}T00:00:00Z`).getTime() -
          new Date(`${search.from}T00:00:00Z`).getTime()) /
        86_400_000
      if (days <= 366) {
        result.range = 'custom'
        result.from = search.from
        result.to = search.to
      }
    }
  }
  return result
}

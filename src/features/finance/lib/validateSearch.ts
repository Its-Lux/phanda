import type { FinanceSearch, FinanceTab, InvoiceStatusFilter } from '../types'

const TABS: readonly FinanceTab[] = ['invoices', 'credit-notes', 'returns', 'refunds']
const STATUSES: readonly InvoiceStatusFilter[] = [
  'all',
  'issued',
  'paid',
  'overdue',
  'credited',
  'void',
]

export function validateFinanceSearch(search: Record<string, unknown>): FinanceSearch {
  const result: FinanceSearch = {}
  if (
    typeof search.tab === 'string' &&
    (TABS as readonly string[]).includes(search.tab) &&
    search.tab !== 'invoices'
  ) {
    result.tab = search.tab as FinanceTab
  }
  if (typeof search.q === 'string' && search.q.trim()) result.q = search.q.trim().slice(0, 100)
  if (
    typeof search.status === 'string' &&
    (STATUSES as readonly string[]).includes(search.status) &&
    search.status !== 'all'
  ) {
    result.status = search.status as InvoiceStatusFilter
  }
  if (typeof search.month === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(search.month))
    result.month = search.month
  const page = Number(search.page)
  if (Number.isInteger(page) && page > 1 && page < 100_000) result.page = page
  return result
}

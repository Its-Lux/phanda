import type { OrderStatus, OrdersSearch } from '../types'

const STATUSES: readonly OrderStatus[] = [
  'pending',
  'confirmed',
  'fulfilled',
  'cancelled',
  'refunded',
]
const UUID = /^[0-9a-f-]{36}$/i

/** Keeps only valid values from the URL. */
export function validateOrdersSearch(search: Record<string, unknown>): OrdersSearch {
  const result: OrdersSearch = {}
  if (
    typeof search.status === 'string' &&
    (STATUSES as readonly string[]).includes(search.status)
  ) {
    result.status = search.status as OrderStatus
  }
  if (typeof search.q === 'string' && search.q.trim()) result.q = search.q.trim().slice(0, 100)
  const page = Number(search.page)
  if (Number.isInteger(page) && page > 1 && page < 100_000) result.page = page
  if (typeof search.selected === 'string' && UUID.test(search.selected)) {
    result.selected = search.selected
  }
  return result
}

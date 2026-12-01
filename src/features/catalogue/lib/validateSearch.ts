import type { CatalogueSearch, StatusFilter, StockFilter } from '../types'

const STOCK: readonly StockFilter[] = ['any', 'in', 'low', 'out']
const STATUS: readonly StatusFilter[] = ['all', 'active', 'draft', 'archived']

function oneOf<T extends string>(value: unknown, allowed: readonly T[]): T | undefined {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value)
    ? (value as T)
    : undefined
}

/** Keeps only valid filter values from the URL; anything else is dropped. */
export function validateCatalogueSearch(search: Record<string, unknown>): CatalogueSearch {
  const result: CatalogueSearch = {}
  if (typeof search.q === 'string' && search.q.trim()) result.q = search.q.slice(0, 100)
  const stock = oneOf(search.stock, STOCK)
  if (stock && stock !== 'any') result.stock = stock
  const status = oneOf(search.status, STATUS)
  if (status && status !== 'active') result.status = status
  if (typeof search.category === 'string' && /^[0-9a-f-]{36}$/i.test(search.category)) {
    result.category = search.category
  }
  return result
}

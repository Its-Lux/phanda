import type { CatalogueProduct, CatalogueSearch } from '../types'
import { productStock } from './stock'

/** Lowercase with accents removed, so "creme" also finds "creme" spelt with an accent. */
function normalise(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
}

function matchesQuery(product: CatalogueProduct, query: string): boolean {
  if (!query) return true
  const words = normalise(query).split(/\s+/)
  const haystack = normalise(
    [
      product.name,
      product.category?.name ?? '',
      ...product.variants.flatMap((variant) => [variant.sku, variant.name ?? '']),
    ].join(' '),
  )
  return words.every((word) => haystack.includes(word))
}

/** Applies the search box and the three filters, in the order shown. */
export function filterProducts(
  products: CatalogueProduct[],
  search: CatalogueSearch,
): CatalogueProduct[] {
  const status = search.status ?? 'active'
  const stock = search.stock ?? 'any'
  return products.filter((product) => {
    if (status !== 'all' && product.status !== status) return false
    if (search.category && product.category?.id !== search.category) return false
    if (stock !== 'any') {
      const { level, anyVariantShort } = productStock(product)
      if (stock === 'out' && level !== 'out') return false
      if (stock === 'low' && !(level === 'low' || (level === 'ok' && anyVariantShort))) return false
      if (stock === 'in' && (level === 'out' || level === 'untracked')) return false
    }
    return matchesQuery(product, search.q ?? '')
  })
}

/** True when any filter differs from the default view. */
export function hasActiveFilters(search: CatalogueSearch): boolean {
  return Boolean(
    search.q ||
    search.category ||
    (search.stock && search.stock !== 'any') ||
    (search.status && search.status !== 'active'),
  )
}

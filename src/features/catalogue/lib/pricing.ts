import { formatCentsRange, inclVatCents } from '@/shared/lib/money'

import type { CatalogueProduct } from '../types'
import { activeVariants } from './stock'

export interface ProductPrices {
  excl: string
  incl: string
}

/**
 * The price column text: one price, or a range across active variants.
 * Prices are stored excl. VAT; incl. VAT is worked out per variant with the
 * product's VAT rate, exactly as checkout does.
 */
export function productPrices(product: CatalogueProduct): ProductPrices | null {
  const variants = activeVariants(product)
  if (variants.length === 0) return null
  const excl = variants.map((variant) => variant.price_cents)
  const incl = excl.map((cents) => inclVatCents(cents, product.tax_rate_bps))
  return {
    excl: formatCentsRange(Math.min(...excl), Math.max(...excl)),
    incl: formatCentsRange(Math.min(...incl), Math.max(...incl)),
  }
}

import type { CatalogueProduct, CatalogueVariant } from '../types'

/**
 * Stock at or below this counts as low. A fixed number for now: the
 * database has no reorder level per variant yet. When one is added, this
 * becomes a per-variant value.
 */
export const LOW_STOCK_THRESHOLD = 5

export type StockLevel = 'untracked' | 'ok' | 'low' | 'out'

export function levelFor(quantity: number): Exclude<StockLevel, 'untracked'> {
  if (quantity <= 0) return 'out'
  if (quantity <= LOW_STOCK_THRESHOLD) return 'low'
  return 'ok'
}

export function variantStock(variant: CatalogueVariant): StockLevel {
  return variant.track_inventory ? levelFor(variant.stock_on_hand) : 'untracked'
}

/** Variants that are switched on. Switched-off variants never count. */
export function activeVariants(product: CatalogueProduct): CatalogueVariant[] {
  return product.variants.filter((variant) => variant.is_active)
}

export interface ProductStock {
  /** Total units across active, tracked variants; null if none are tracked. */
  quantity: number | null
  level: StockLevel
  /** True when any single variant is low or out, even if the total is fine. */
  anyVariantShort: boolean
}

export function productStock(product: CatalogueProduct): ProductStock {
  const tracked = activeVariants(product).filter((variant) => variant.track_inventory)
  if (tracked.length === 0) return { quantity: null, level: 'untracked', anyVariantShort: false }
  const quantity = tracked.reduce((sum, variant) => sum + Math.max(0, variant.stock_on_hand), 0)
  return {
    quantity,
    level: levelFor(quantity),
    anyVariantShort: tracked.some((variant) => levelFor(variant.stock_on_hand) !== 'ok'),
  }
}

import type { Enum } from '@/shared/types/database.overrides'

export type ProductStatus = Enum<'product_status'>

export interface CatalogueVariant {
  id: string
  name: string | null
  sku: string
  price_cents: number
  stock_on_hand: number
  track_inventory: boolean
  is_active: boolean
}

export interface CatalogueProduct {
  id: string
  name: string
  slug: string
  status: ProductStatus
  tax_rate_bps: number
  category: { id: string; name: string } | null
  variants: CatalogueVariant[]
  /** At most one: the cover image, for the list thumbnail. */
  images: { storage_path: string }[]
}

export interface CatalogueCategory {
  id: string
  name: string
}

export type StockFilter = 'any' | 'in' | 'low' | 'out'
export type StatusFilter = 'all' | ProductStatus

/** The list's filters, kept in the URL so a filtered view can be shared. */
export interface CatalogueSearch {
  q?: string
  stock?: StockFilter
  status?: StatusFilter
  category?: string
}

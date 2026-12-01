import { supabase, toDatabaseError, unwrap } from '@/shared/lib/supabase'

import type { CatalogueCategory, CatalogueProduct } from '../types'

const PRODUCT_COLUMNS = `
  id, name, slug, status, tax_rate_bps,
  category:product_categories(id, name),
  variants:product_variants(id, name, sku, price_cents, stock_on_hand, track_inventory, is_active),
  images:catalogue_images(storage_path)
`

export const catalogueApi = {
  /**
   * Every product in the store with its variants, for the staff list. RLS
   * limits this to stores the person works in. Stores hold tens to a few
   * hundred products, so filtering happens in the browser.
   */
  listProducts: (storeId: string): Promise<CatalogueProduct[]> =>
    unwrap(
      supabase
        .from('products')
        .select(PRODUCT_COLUMNS)
        .eq('tenant_id', storeId)
        .order('name')
        .order('sku', { referencedTable: 'product_variants' })
        // Only the cover, for the thumbnail
        .order('sort_order', { referencedTable: 'catalogue_images' })
        .limit(1, { referencedTable: 'catalogue_images' }),
    ),

  listCategories: (storeId: string): Promise<CatalogueCategory[]> =>
    unwrap(
      supabase
        .from('product_categories')
        .select('id, name')
        .eq('tenant_id', storeId)
        .order('sort_order')
        .order('name'),
    ),

  /** The number shown on the Services tab. Counts rows without fetching them. */
  countServices: async (storeId: string): Promise<number> => {
    const { count, error } = await supabase
      .from('services')
      .select('id', { count: 'exact', head: true })
      .eq('tenant_id', storeId)
    if (error) throw toDatabaseError(error)
    return count ?? 0
  },
}

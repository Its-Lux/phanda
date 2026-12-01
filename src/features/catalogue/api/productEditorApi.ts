import type { PostgrestError } from '@supabase/supabase-js'

import { parseRandToCents } from '@/shared/lib/money'
import { DatabaseError, supabase, toDatabaseError, unwrap } from '@/shared/lib/supabase'
import { slugify } from '@/shared/lib/text'

import { type EditableProduct, type ProductForm, parseStock } from '../lib/productForm'

const EDITABLE_COLUMNS = `
  id, name, slug, description, status, category_id, tax_rate_bps,
  variants:product_variants(id, name, sku, price_cents, stock_on_hand, track_inventory, is_active)
`

/** A clearer message when the database rejects a SKU used by another product. */
function skuAwareError(error: PostgrestError): DatabaseError {
  const base = toDatabaseError(error)
  const match = /\(tenant_id, sku\)=\([^,]+, (.+)\) already exists/.exec(error.details ?? '')
  if (error.code === '23505' && match?.[1]) {
    return new DatabaseError(
      'conflict',
      `SKU ${match[1]} is already used by another product in this store.`,
      error,
    )
  }
  return base
}

async function run(query: PromiseLike<{ error: PostgrestError | null }>): Promise<void> {
  const { error } = await query
  if (error) throw skuAwareError(error)
}

export interface SaveProductInput {
  storeId: string
  /** Undefined for a new product. */
  productId?: string
  form: ProductForm
}

export const productEditorApi = {
  getProduct: (storeId: string, productId: string): Promise<EditableProduct | null> =>
    unwrap(
      supabase
        .from('products')
        .select(EDITABLE_COLUMNS)
        .eq('tenant_id', storeId)
        .eq('id', productId)
        .order('sku', { referencedTable: 'product_variants' })
        .maybeSingle(),
    ),

  /**
   * Saves in three steps: the product, its variants, then stock changes.
   * The database has no single "save product" function, so these are not
   * one transaction. Each step is safe to repeat, so if one fails the person
   * can fix the problem and save again. Returns the product id.
   */
  saveProduct: async ({ storeId, productId, form }: SaveProductInput): Promise<string> => {
    const fields = {
      name: form.name.trim(),
      description: form.description.trim() || null,
      category_id: form.categoryId || null,
      tax_rate_bps: form.taxRateBps,
      status: form.status,
    }

    // 1. The product. A new product gets a slug from its name; if that slug is
    //    taken, try name-2, name-3 and so on.
    let id = productId
    if (!id) {
      const base = slugify(fields.name)
      for (let attempt = 1; attempt <= 20 && !id; attempt += 1) {
        const slug = attempt === 1 ? base : `${base}-${attempt}`
        const { data, error } = await supabase
          .from('products')
          .insert({ ...fields, tenant_id: storeId, slug })
          .select('id')
          .single()
        if (!error) id = data.id
        else if (error.code !== '23505') throw skuAwareError(error)
      }
      if (!id) throw new Error('Could not find a free web address for this product. Rename it.')
    } else {
      await run(supabase.from('products').update(fields).eq('tenant_id', storeId).eq('id', id))
    }

    // 2. Variants. New rows are inserted with their client-made id, so a retry
    //    after a later failure finds them already there and updates instead.
    const { data: existing, error: existingError } = await supabase
      .from('product_variants')
      .select('id, stock_on_hand')
      .eq('tenant_id', storeId)
      .eq('product_id', id)
    if (existingError) throw toDatabaseError(existingError)
    const stockById = new Map(existing.map((row) => [row.id, row.stock_on_hand]))

    for (const variant of form.variants) {
      const values = {
        name: variant.name.trim() || null,
        sku: variant.sku.trim(),
        price_cents: parseRandToCents(variant.price) ?? 0,
        track_inventory: variant.trackInventory,
        is_active: variant.isActive,
      }
      if (stockById.has(variant.id)) {
        await run(
          supabase
            .from('product_variants')
            .update(values)
            .eq('tenant_id', storeId)
            .eq('id', variant.id),
        )
      } else {
        await run(
          supabase
            .from('product_variants')
            .insert({ ...values, id: variant.id, tenant_id: storeId, product_id: id }),
        )
        stockById.set(variant.id, 0)
      }
    }

    // 3. Stock. It can only change through the inventory ledger, so record
    //    the difference between the stock shown and what's on hand now.
    for (const variant of form.variants) {
      if (!variant.trackInventory) continue
      const target = parseStock(variant.stock)
      const current = stockById.get(variant.id) ?? 0
      if (target === null || target === current) continue
      await run(
        supabase.from('inventory_movements').insert({
          tenant_id: storeId,
          variant_id: variant.id,
          quantity_delta: target - current,
          reason: current === 0 && target > 0 ? 'restock' : 'adjustment',
        }),
      )
    }

    return id
  },
}

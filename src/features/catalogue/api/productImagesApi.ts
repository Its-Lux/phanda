import { CATALOGUE_BUCKET, supabase, toDatabaseError, unwrap } from '@/shared/lib/supabase'

import { prepareImage } from '../lib/prepareImage'

export interface ProductImage {
  id: string
  storage_path: string
  alt_text: string | null
  sort_order: number
  is_primary: boolean
  width: number | null
  height: number | null
}

const COLUMNS = 'id, storage_path, alt_text, sort_order, is_primary, width, height'

function storageError(message: string): Error {
  return new Error(
    message.includes('exceeded') || message.toLowerCase().includes('size')
      ? 'The file is over the 5 MB limit.'
      : `The upload failed: ${message}`,
  )
}

export const productImagesApi = {
  list: (storeId: string, productId: string): Promise<ProductImage[]> =>
    unwrap(
      supabase
        .from('catalogue_images')
        .select(COLUMNS)
        .eq('tenant_id', storeId)
        .eq('product_id', productId)
        .order('sort_order'),
    ),

  /**
   * Uploads the file first, then records it, as the backend requires (an
   * image row must point at a file that exists). If recording fails, the
   * file is removed again so nothing is left behind.
   */
  upload: async (input: {
    storeId: string
    productId: string
    file: File
    sortOrder: number
    isCover: boolean
  }): Promise<void> => {
    const prepared = await prepareImage(input.file)
    const path = `${input.storeId}/products/${input.productId}/${crypto.randomUUID()}.${prepared.extension}`

    const { error: uploadError } = await supabase.storage
      .from(CATALOGUE_BUCKET)
      .upload(path, prepared.blob, {
        contentType: prepared.contentType,
        // The name is unique, so browsers and CDNs may cache it forever
        cacheControl: '31536000',
        upsert: false,
      })
    if (uploadError) throw storageError(uploadError.message)

    const { error } = await supabase.from('catalogue_images').insert({
      tenant_id: input.storeId,
      product_id: input.productId,
      storage_path: path,
      sort_order: input.sortOrder,
      is_primary: input.isCover,
      width: prepared.width,
      height: prepared.height,
    })
    if (error) {
      await supabase.storage.from(CATALOGUE_BUCKET).remove([path])
      throw toDatabaseError(error)
    }
  },

  /** Deletes the file, then the row, in the order the backend expects. */
  remove: async (storeId: string, image: ProductImage): Promise<void> => {
    const { error: storageErr } = await supabase.storage
      .from(CATALOGUE_BUCKET)
      .remove([image.storage_path])
    if (storageErr) throw storageError(storageErr.message)
    const { error } = await supabase
      .from('catalogue_images')
      .delete()
      .eq('tenant_id', storeId)
      .eq('id', image.id)
    if (error) throw toDatabaseError(error)
  },

  /**
   * Saves the order and makes the first image the cover. Done in two passes
   * (temporary positions, then final ones) so a unique rule on position or
   * on "one cover per product" can never be broken half-way through.
   */
  saveOrder: async (storeId: string, orderedIds: string[]): Promise<void> => {
    for (const [pass, offset] of [
      [1, 1000],
      [2, 0],
    ] as const) {
      for (const [index, id] of orderedIds.entries()) {
        const { error } = await supabase
          .from('catalogue_images')
          .update({ sort_order: index + offset, is_primary: pass === 2 && index === 0 })
          .eq('tenant_id', storeId)
          .eq('id', id)
        if (error) throw toDatabaseError(error)
      }
    }
  },

  saveAltText: async (storeId: string, id: string, altText: string): Promise<void> => {
    const { error } = await supabase
      .from('catalogue_images')
      .update({ alt_text: altText.trim() || null })
      .eq('tenant_id', storeId)
      .eq('id', id)
    if (error) throw toDatabaseError(error)
  },
}

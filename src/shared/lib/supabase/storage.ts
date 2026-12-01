import { supabase } from './client'

/** The public bucket holding product, service and logo images. */
export const CATALOGUE_BUCKET = 'catalogue'

/** The public URL for a file in the catalogue bucket. No network call. */
export function catalogueImageUrl(storagePath: string): string {
  return supabase.storage.from(CATALOGUE_BUCKET).getPublicUrl(storagePath).data.publicUrl
}

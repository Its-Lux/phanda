import { createClient, type PostgrestSingleResponse } from '@supabase/supabase-js'

import { env } from '@/shared/config/env'
import type { Database } from '@/shared/types/database.overrides'

import { toDatabaseError } from './errors'

/**
 * The single Supabase client. Typed with the corrected Database type, so
 * every table, view and function call is checked at compile time.
 */
export const supabase = createClient<Database>(env.SUPABASE_URL, env.SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    // PKCE keeps tokens out of the URL after email links and OAuth redirects
    flowType: 'pkce',
  },
})

/**
 * Awaits a Supabase query and returns its data, or throws a DatabaseError.
 * Use it in every feature api/ function so TanStack Query sees failures as
 * thrown errors, which drives isError and the error UI.
 */
export async function unwrap<T>(query: PromiseLike<PostgrestSingleResponse<T>>): Promise<T> {
  const { data, error } = await query
  if (error) throw toDatabaseError(error)
  return data
}

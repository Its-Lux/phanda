import { supabase, unwrap } from '@/shared/lib/supabase'

import type { StoreMembership, StoreRole, StoreSummary } from '../types'

const STORE_COLUMNS =
  'id, name, slug, logo_path, city, business_type, currency, timezone, is_active, suspended_at'

export const storesApi = {
  /**
   * The store for a URL slug, or null. RLS decides visibility: anyone sees
   * active stores, and members also see their own inactive store.
   */
  getBySlug: (slug: string): Promise<StoreSummary | null> =>
    unwrap(supabase.from('tenants').select(STORE_COLUMNS).eq('slug', slug).maybeSingle()),

  /** Active stores for the platform home page, alphabetically. */
  listActive: (): Promise<StoreSummary[]> =>
    unwrap(
      supabase.from('tenants').select(STORE_COLUMNS).eq('is_active', true).order('name').limit(50),
    ),

  /** The signed-in person's role in one store, or null if not a member. */
  getMyRole: async (storeId: string, userId: string): Promise<StoreRole | null> => {
    const row = await unwrap(
      supabase
        .from('tenant_members')
        .select('role')
        .eq('tenant_id', storeId)
        .eq('user_id', userId)
        .maybeSingle(),
    )
    return row?.role ?? null
  },

  /** Every store the signed-in person works in. */
  listMyMemberships: async (userId: string): Promise<StoreMembership[]> => {
    const rows = await unwrap(
      supabase
        .from('tenant_members')
        .select('role, store:tenants!inner(id, name, slug, is_active)')
        .eq('user_id', userId),
    )
    return rows
      .map((row) => ({ role: row.role, store: row.store }))
      .sort((a, b) => a.store.name.localeCompare(b.store.name))
  },
}

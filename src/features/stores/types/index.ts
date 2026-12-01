import type { Enum } from '@/shared/types/database.overrides'

export type StoreRole = Enum<'tenant_role'>

/** The store fields every page needs. Fetched once per slug and cached. */
export interface StoreSummary {
  id: string
  name: string
  slug: string
  logo_path: string | null
  city: string | null
  business_type: string
  currency: string
  timezone: string
  is_active: boolean
  suspended_at: string | null
}

/** One store the signed-in person works in, with their role there. */
export interface StoreMembership {
  role: StoreRole
  store: Pick<StoreSummary, 'id' | 'name' | 'slug' | 'is_active'>
}

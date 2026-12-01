import type { Enum } from '@/shared/types/database.overrides'

/** A person's role in one store, lowest to highest: viewer, member, admin, owner. */
export type StoreRole = Enum<'tenant_role'>

const RANK: Record<StoreRole, number> = { viewer: 0, member: 1, admin: 2, owner: 3 }

/** True when `role` is at least `minimum`, for example hasRole('admin', 'member'). */
export function hasRole(role: StoreRole, minimum: StoreRole): boolean {
  return RANK[role] >= RANK[minimum]
}

export const ROLE_LABELS: Record<StoreRole, string> = {
  owner: 'Owner',
  admin: 'Admin',
  member: 'Staff',
  viewer: 'Viewer',
}

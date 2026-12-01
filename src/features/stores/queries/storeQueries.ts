import { queryOptions } from '@tanstack/react-query'

import { storesApi } from '../api/storesApi'

/**
 * Query keys and options for stores. Route guards and components share
 * these, so a store resolved by a guard is already cached for the page.
 */
export const storeKeys = {
  all: ['stores'] as const,
  bySlug: (slug: string) => [...storeKeys.all, 'by-slug', slug] as const,
  active: () => [...storeKeys.all, 'active'] as const,
  myRole: (storeId: string, userId: string) =>
    [...storeKeys.all, storeId, 'my-role', userId] as const,
  myMemberships: (userId: string) => [...storeKeys.all, 'my-memberships', userId] as const,
}

export const storeBySlugQuery = (slug: string) =>
  queryOptions({
    queryKey: storeKeys.bySlug(slug),
    queryFn: () => storesApi.getBySlug(slug),
    staleTime: 5 * 60 * 1000,
  })

export const activeStoresQuery = () =>
  queryOptions({
    queryKey: storeKeys.active(),
    queryFn: storesApi.listActive,
  })

export const myRoleQuery = (storeId: string, userId: string) =>
  queryOptions({
    queryKey: storeKeys.myRole(storeId, userId),
    queryFn: () => storesApi.getMyRole(storeId, userId),
  })

export const myMembershipsQuery = (userId: string) =>
  queryOptions({
    queryKey: storeKeys.myMemberships(userId),
    queryFn: () => storesApi.listMyMemberships(userId),
  })

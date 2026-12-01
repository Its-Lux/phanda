import { createRoute, notFound } from '@tanstack/react-router'
import { rootRoute } from './rootRoute'
import { storeBySlugQuery } from '@/features/stores'
import { StoreNotFoundPage } from '@/app/layout/RouteFallbacks'

/**
 * Resolves the store from the URL. fetchQuery reuses the cached store while
 * it is fresh (5 minutes) and refetches after that. Children read `store`
 * from the route context, and its id goes into every query key below this
 * route.
 */
export const storeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/s/$storeSlug',
  beforeLoad: async ({ context, params }) => {
    const store = await context.queryClient.fetchQuery(storeBySlugQuery(params.storeSlug))
    if (!store) throw notFound()
    return { store }
  },
  notFoundComponent: StoreNotFoundPage,
})

import { createRoute, notFound } from '@tanstack/react-router'
import { authedRoute } from './authedRoute'
import { myRoleQuery, storeBySlugQuery } from '@/features/stores'
import { RouteErrorPage, StoreNotFoundPage } from '@/app/layout/RouteFallbacks'
import { ManageLayout } from '@/app/layout/manage/ManageLayout'
import { AccessDeniedError } from '../guards'

/**
 * The staff area for one store. Runs after the sign-in guard, so `session`
 * is available. Children receive `store` and `role`; a child that needs a
 * higher role checks it with hasRole() in its own beforeLoad. Renders the
 * staff shell around every child page.
 */
export const manageRoute = createRoute({
  getParentRoute: () => authedRoute,
  path: 'manage/$storeSlug',
  beforeLoad: async ({ context, params }) => {
    const store = await context.queryClient.fetchQuery(storeBySlugQuery(params.storeSlug))
    if (!store) throw notFound()
    const role = await context.queryClient.fetchQuery(myRoleQuery(store.id, context.session.userId))
    if (!role) throw new AccessDeniedError()
    return { store, role }
  },
  component: ManageLayout,
  // The staff area draws its own top bar and sidebar instead of the public navbar
  staticData: { ownShell: true },
  notFoundComponent: StoreNotFoundPage,
  errorComponent: RouteErrorPage,
})

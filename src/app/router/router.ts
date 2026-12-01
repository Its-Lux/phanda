import { createRouter } from '@tanstack/react-router'
import { queryClient } from '@/shared/lib/query'
import { PendingPage } from '@/app/layout/RouteFallbacks'
import { rootRoute } from './routes/rootRoute'
import { indexRoute } from './routes/indexRoute'
import { signInRoute } from './routes/signInRoute'
import { signUpRoute } from './routes/signUpRoute'
import { authCallbackRoute } from './routes/authCallbackRoute'
import { authedRoute } from './routes/authedRoute'
import { accountRoute } from './routes/accountRoute'
import { storeRoute } from './routes/storeRoute'
import { storeIndexRoute } from './routes/storeIndexRoute'
import { manageRoute } from './routes/manageRoute'
import { manageIndexRoute } from './routes/manageIndexRoute'
import { manageCatalogueRoute } from './routes/manageCatalogueRoute'
import { manageEditProductRoute, manageNewProductRoute } from './routes/manageProductRoute'
import { manageShipmentsRoute } from './routes/manageShipmentsRoute'
import { manageOrderDetailRoute, manageOrdersRoute } from './routes/manageOrdersRoutes'
import { manageFinanceRoute } from './routes/manageFinanceRoute'
import { manageReportsRoute } from './routes/manageReportsRoute'
// Note: The following imports are used by plop to add new routes. Do not remove them.
// plop:route-import
import { todosRoute } from './routes/todosRoute'
import { todoDetailRoute } from './routes/todoDetailRoute'
import { guideRoute } from './routes/guideRoute'

const routeTree = rootRoute.addChildren([
  indexRoute,
  signInRoute,
  signUpRoute,
  authCallbackRoute,
  storeRoute.addChildren([storeIndexRoute]),
  authedRoute.addChildren([
    accountRoute,
    manageRoute.addChildren([
      manageIndexRoute,
      manageCatalogueRoute,
      manageNewProductRoute,
      manageEditProductRoute,
      manageShipmentsRoute,
      manageOrdersRoute,
      manageOrderDetailRoute,
      manageFinanceRoute,
      manageReportsRoute,
    ]),
  ]),
  // Note: The following imports are used by plop to add new routes. Do not remove them.
  // plop:route-child
  todosRoute,
  todoDetailRoute,
  ...(import.meta.env.DEV ? [guideRoute] : []),
])

export const router = createRouter({
  routeTree,
  context: { queryClient },
  defaultPreload: 'intent',
  // TanStack Query owns caching, so the router always asks it afresh
  defaultPreloadStaleTime: 0,
  defaultPendingComponent: PendingPage,
  defaultPendingMs: 400,
  scrollRestoration: true,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

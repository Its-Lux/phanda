import { createRootRouteWithContext } from '@tanstack/react-router'
import { Layout } from '@/app/layout/Layout'
import { DefaultNotFoundPage, RouteErrorPage } from '@/app/layout/RouteFallbacks'
import type { RouterContext } from '../routerContext'

export const rootRoute = createRootRouteWithContext<RouterContext>()({
  component: Layout,
  notFoundComponent: DefaultNotFoundPage,
  errorComponent: RouteErrorPage,
})

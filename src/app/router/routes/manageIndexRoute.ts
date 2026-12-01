import { createRoute } from '@tanstack/react-router'
import { manageRoute } from './manageRoute'
import { DashboardView } from '../views/DashboardView'

export const manageIndexRoute = createRoute({
  getParentRoute: () => manageRoute,
  path: '/',
  component: DashboardView,
})

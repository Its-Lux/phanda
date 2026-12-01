import { createRoute, lazyRouteComponent } from '@tanstack/react-router'
import { manageRoute } from './manageRoute'
import { hasRole } from '@/shared/lib/roles'
// Imported from its own file, not the feature's index, so the page code
// stays out of the main bundle
import { validateReportsSearch } from '@/features/reports/lib/validateSearch'
import { AccessDeniedError } from '../guards'

/** Reports are for owners and admins, matching the backend's reporting functions. */
export const manageReportsRoute = createRoute({
  getParentRoute: () => manageRoute,
  path: 'reports',
  validateSearch: validateReportsSearch,
  beforeLoad: ({ context }) => {
    if (!hasRole(context.role, 'admin')) {
      throw new AccessDeniedError('Reports are for owners and admins.')
    }
  },
  component: lazyRouteComponent(() => import('@/features/reports'), 'ReportsPage'),
})

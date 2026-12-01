import { createRoute, lazyRouteComponent } from '@tanstack/react-router'
import { manageRoute } from './manageRoute'
import { hasRole } from '@/shared/lib/roles'
// Imported from its own file, not the feature's index, so the page code
// stays out of the main bundle
import { validateFinanceSearch } from '@/features/finance/lib/validateSearch'
import { AccessDeniedError } from '../guards'

/**
 * Finance is for owners and admins, matching the backend's rules. Anyone
 * else following a link gets the "No access" page.
 */
export const manageFinanceRoute = createRoute({
  getParentRoute: () => manageRoute,
  path: 'finance',
  validateSearch: validateFinanceSearch,
  beforeLoad: ({ context }) => {
    if (!hasRole(context.role, 'admin')) {
      throw new AccessDeniedError('Finance is for owners and admins.')
    }
  },
  component: lazyRouteComponent(() => import('@/features/finance'), 'FinancePage'),
})

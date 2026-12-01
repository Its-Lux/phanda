import { createRoute } from '@tanstack/react-router'
import { rootRoute } from './rootRoute'
import { requireSession } from '../guards'

/**
 * Layout route with no URL segment. Every child needs a signed-in person,
 * and receives `session` in its route context.
 */
export const authedRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: '_authed',
  beforeLoad: async ({ location }) => ({ session: await requireSession(location) }),
})

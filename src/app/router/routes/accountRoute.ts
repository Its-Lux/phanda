import { createRoute } from '@tanstack/react-router'
import { authedRoute } from './authedRoute'
import { AccountView } from '../views/AccountView'

export const accountRoute = createRoute({
  getParentRoute: () => authedRoute,
  path: 'account',
  component: AccountView,
})

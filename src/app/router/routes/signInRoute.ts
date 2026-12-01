import { createRoute } from '@tanstack/react-router'
import { rootRoute } from './rootRoute'
import { SignInPage, validateAuthSearch } from '@/features/auth'
import { redirectIfSignedIn } from '../guards'

export const signInRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sign-in',
  validateSearch: validateAuthSearch,
  beforeLoad: ({ search }) => redirectIfSignedIn(search.redirect),
  component: SignInPage,
})

import { createRoute } from '@tanstack/react-router'
import { rootRoute } from './rootRoute'
import { SignUpPage, validateAuthSearch } from '@/features/auth'
import { redirectIfSignedIn } from '../guards'

export const signUpRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sign-up',
  validateSearch: validateAuthSearch,
  beforeLoad: ({ search }) => redirectIfSignedIn(search.redirect),
  component: SignUpPage,
})

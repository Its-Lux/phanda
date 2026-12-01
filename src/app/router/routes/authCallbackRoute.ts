import { createRoute } from '@tanstack/react-router'
import { rootRoute } from './rootRoute'
import { AuthCallbackPage, type AuthSearch, validateAuthSearch } from '@/features/auth'

interface CallbackSearch extends AuthSearch {
  /** Supabase adds this when a link has expired or was already used */
  error_description?: string
}

export const authCallbackRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/auth/callback',
  validateSearch: (search: Record<string, unknown>): CallbackSearch => {
    const base = validateAuthSearch(search)
    const message = search.error_description
    return typeof message === 'string' && message.length > 0
      ? { ...base, error_description: message.slice(0, 300) }
      : base
  },
  component: AuthCallbackPage,
})

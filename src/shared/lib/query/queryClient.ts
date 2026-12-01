import { QueryClient } from '@tanstack/react-query'

/**
 * The one QueryClient. It lives in a module, not in React state, because
 * the router needs it too: route guards use it to load and cache the store
 * and the membership before a page renders.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      retry: 1,
    },
  },
})

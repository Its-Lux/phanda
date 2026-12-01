import { createRoute } from '@tanstack/react-router'
import { storeRoute } from './storeRoute'
import { StorefrontHomePage } from '@/features/stores'

export const storeIndexRoute = createRoute({
  getParentRoute: () => storeRoute,
  path: '/',
  component: StorefrontHomePage,
})

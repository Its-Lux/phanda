import { createRoute } from '@tanstack/react-router'
import { rootRoute } from './rootRoute'
import { StoreDirectoryPage } from '@/features/stores'

export const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: StoreDirectoryPage,
})

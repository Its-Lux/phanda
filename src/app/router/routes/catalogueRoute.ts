import { createRoute } from '@tanstack/react-router'
import { rootRoute } from './rootRoute'
import { CataloguePage } from '@/features/catalogue'

export const catalogueRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/catalogue',
  component: CataloguePage,
})

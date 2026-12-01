import { createRoute } from '@tanstack/react-router'
import { manageRoute } from './manageRoute'
import { CataloguePage, validateCatalogueSearch } from '@/features/catalogue'

/** Every staff role can view the catalogue; editing rules arrive with the editor. */
export const manageCatalogueRoute = createRoute({
  getParentRoute: () => manageRoute,
  path: 'catalogue',
  validateSearch: validateCatalogueSearch,
  component: CataloguePage,
})

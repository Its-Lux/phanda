import { createRoute } from '@tanstack/react-router'
import { manageRoute } from './manageRoute'
import { EditProductPage, NewProductPage } from '@/features/catalogue'
import { hasRole } from '@/features/stores'
import { AccessDeniedError } from '../guards'

/** Creating needs a role that can edit (member and up). */
export const manageNewProductRoute = createRoute({
  getParentRoute: () => manageRoute,
  path: 'catalogue/new',
  beforeLoad: ({ context }) => {
    if (!hasRole(context.role, 'member')) {
      throw new AccessDeniedError('Ask an admin or staff member to add products.')
    }
  },
  component: NewProductPage,
})

/** Every role can open a product; viewers see it read-only. */
export const manageEditProductRoute = createRoute({
  getParentRoute: () => manageRoute,
  path: 'catalogue/$productId',
  component: EditProductPage,
})

import { createRoute } from '@tanstack/react-router'
import { manageRoute } from './manageRoute'
import { ShipmentsPage, validateShipmentsSearch } from '@/features/shipments'

/** Every staff role can view shipments; members and up can create and update them. */
export const manageShipmentsRoute = createRoute({
  getParentRoute: () => manageRoute,
  path: 'shipments',
  validateSearch: validateShipmentsSearch,
  component: ShipmentsPage,
})

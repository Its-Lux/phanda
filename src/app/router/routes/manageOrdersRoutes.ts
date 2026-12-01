import { createRoute } from '@tanstack/react-router'
import { manageRoute } from './manageRoute'
import { OrderDetailPage, OrdersPage, validateOrdersSearch } from '@/features/orders'

/** Every staff role can view orders; members and up can act on them. */
export const manageOrdersRoute = createRoute({
  getParentRoute: () => manageRoute,
  path: 'orders',
  validateSearch: validateOrdersSearch,
  component: OrdersPage,
})

export const manageOrderDetailRoute = createRoute({
  getParentRoute: () => manageRoute,
  path: 'orders/$orderId',
  component: OrderDetailPage,
})

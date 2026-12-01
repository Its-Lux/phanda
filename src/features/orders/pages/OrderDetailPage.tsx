import { useQuery } from '@tanstack/react-query'
import { Link, getRouteApi } from '@tanstack/react-router'

import { hasRole } from '@/shared/lib/roles'
import { EmptyState, ErrorState, LoadingState } from '@/shared/ui/feedback'

import { OrderActionsBar } from '../components/OrderActionsBar'
import { OrderStatusBadge, PaymentBadge } from '../components/OrderBadges'
import {
  CustomerBlock,
  FulfilmentBlock,
  HistoryBlock,
  OrderStepper,
  PaymentBlock,
  ShipmentsBlock,
} from '../components/OrderInfo'
import { OrderLines } from '../components/OrderLines'
import { formatDateTime } from '../lib/dates'
import { orderDetailQuery } from '../queries/ordersQueries'

const route = getRouteApi('/_authed/manage/$storeSlug/orders/$orderId')

/** Hi-fi 01, the full order page. Also the order view on tablets and phones. */
export function OrderDetailPage() {
  const { store, role } = route.useRouteContext()
  const { orderId } = route.useParams()
  const canEdit = hasRole(role, 'member')
  const query = useQuery(orderDetailQuery(store.id, orderId))

  const breadcrumb = (
    <Link
      to="/manage/$storeSlug/orders"
      params={{ storeSlug: store.slug }}
      className="text-[13px] font-medium text-muted"
    >
      Orders /
    </Link>
  )

  if (query.isPending) return <LoadingState label="Loading order" />
  if (query.error) {
    return (
      <ErrorState
        title="Couldn't load this order"
        message={query.error.message}
        onRetry={() => void query.refetch()}
        retrying={query.isFetching}
      />
    )
  }
  const order = query.data
  if (!order) {
    return (
      <EmptyState
        title="Order not found"
        message="It may belong to another store, or the link is wrong."
        action={
          <Link to="/manage/$storeSlug/orders" params={{ storeSlug: store.slug }}>
            Back to orders
          </Link>
        }
      />
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-6 sm:px-8 sm:py-8">
      {breadcrumb}
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-[28px] leading-tight sm:text-[34px]">
            Order <span className="money">#{order.orderNumber}</span>
          </h1>
          <OrderStatusBadge status={order.status} />
          <PaymentBadge paymentStatus={order.paymentStatus} expiresAt={order.expiresAt} />
        </div>
        <p className="text-sm text-muted">Placed {formatDateTime(order.placedAt)}</p>
        <OrderStepper order={order} />
      </header>

      <OrderActionsBar storeId={store.id} storeSlug={store.slug} order={order} canEdit={canEdit} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
        <div className="flex min-w-0 flex-col gap-6">
          <OrderLines order={order} variant="full" />
          <section aria-labelledby="shipments-title" className="flex flex-col gap-3">
            <h2 id="shipments-title" className="font-display text-xl">
              Shipments <span className="money text-base text-muted">{order.shipments.length}</span>
            </h2>
            <ShipmentsBlock order={order} />
            <p className="text-[13px] text-muted">
              Bookings {order.bookingCount} &middot; Invoices {order.invoiceCount}
            </p>
          </section>
          {order.notes && (
            <section aria-labelledby="notes-title">
              <h2 id="notes-title" className="eyebrow pb-1.5">
                Notes
              </h2>
              <p className="whitespace-pre-line text-sm">{order.notes}</p>
            </section>
          )}
        </div>
        <aside
          className="flex flex-col gap-5 rounded-card border border-border bg-surface p-5 shadow-card"
          aria-label="Order details"
        >
          <CustomerBlock order={order} />
          <PaymentBlock order={order} />
          <FulfilmentBlock order={order} />
          <HistoryBlock order={order} />
        </aside>
      </div>
    </div>
  )
}

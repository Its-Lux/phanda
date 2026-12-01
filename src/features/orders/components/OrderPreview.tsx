import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'

import { SkeletonLoader } from '@/shared/ui/SkeletonLoader'

import { formatDateTime } from '../lib/dates'
import { orderDetailQuery } from '../queries/ordersQueries'
import { OrderActionsBar } from './OrderActionsBar'
import { OrderStatusBadge, PaymentBadge } from './OrderBadges'
import { FulfilmentBlock, PaymentBlock } from './OrderInfo'
import { OrderLines } from './OrderLines'

interface OrderPreviewProps {
  storeId: string
  storeSlug: string
  orderId: string
  canEdit: boolean
}

/** The pane beside the list on wide screens, with a link to the full page. */
export function OrderPreview({ storeId, storeSlug, orderId, canEdit }: OrderPreviewProps) {
  const query = useQuery(orderDetailQuery(storeId, orderId))

  if (query.isPending) return <SkeletonLoader heights={[40, 80, 160]} label="Loading order" />
  if (query.error) {
    return (
      <p role="alert" className="text-sm text-status-danger">
        Couldn&apos;t load this order. {query.error.message}
      </p>
    )
  }
  const order = query.data
  if (!order) return <p className="text-sm text-muted">This order no longer exists.</p>

  return (
    <section aria-labelledby="preview-title" className="flex flex-col gap-4">
      <header className="flex flex-wrap items-center gap-2.5">
        <h2 id="preview-title" className="font-display text-2xl">
          Order <span className="money">#{order.orderNumber}</span>
        </h2>
        <OrderStatusBadge status={order.status} />
        <PaymentBadge paymentStatus={order.paymentStatus} expiresAt={order.expiresAt} />
        <Link
          to="/manage/$storeSlug/orders/$orderId"
          params={{ storeSlug, orderId: order.id }}
          className="ml-auto text-sm font-semibold"
        >
          Open full page
        </Link>
      </header>
      <p className="text-sm text-muted">
        {order.customer?.name ?? 'Walk-in customer'} &middot; placed{' '}
        {formatDateTime(order.placedAt)}
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <FulfilmentBlock order={order} />
        <PaymentBlock order={order} />
      </div>
      <OrderLines order={order} variant="compact" />
      <OrderActionsBar storeId={storeId} storeSlug={storeSlug} order={order} canEdit={canEdit} />
    </section>
  )
}

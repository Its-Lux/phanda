import { Link } from '@tanstack/react-router'

import { formatCents } from '@/shared/lib/money'

import { formatShortDate } from '../lib/dates'
import { PAYMENT_LABELS, paymentDisplay } from '../lib/status'
import type { OrderListItem, OrdersSearch } from '../types'
import { OrderStatusBadge, PaymentBadge } from './OrderBadges'

interface OrderRowsProps {
  orders: OrderListItem[]
  storeSlug: string
  search: OrdersSearch
  selectedId: string | undefined
}

/**
 * Wide screens (1100 px and up): a list beside the preview pane. Choosing
 * an order shows it in the pane, keeping your place in the list.
 */
export function OrderList({ orders, storeSlug, search, selectedId }: OrderRowsProps) {
  return (
    <ul className="divide-y divide-well">
      {orders.map((order) => {
        const selected = order.id === selectedId
        const meta = [
          order.customerName ?? 'Walk-in customer',
          formatShortDate(order.placedAt),
          PAYMENT_LABELS[paymentDisplay(order)],
          order.fulfilmentShort,
        ]
          .filter(Boolean)
          .join(' \u00b7 ')
        return (
          <li key={order.id}>
            <Link
              to="/manage/$storeSlug/orders"
              params={{ storeSlug }}
              search={{ ...search, selected: order.id }}
              // The router marks the open order's link with aria-current="page"
              className={`block px-5 py-3.5 text-foreground no-underline hover:bg-background ${
                selected ? 'bg-accent-subtle shadow-[inset_3px_0_0_var(--color-accent)]' : ''
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className="money font-semibold">#{order.orderNumber}</span>
                <OrderStatusBadge status={order.status} />
                <span className="money ml-auto font-semibold">{formatCents(order.totalCents)}</span>
              </span>
              <span className="mt-1 block truncate text-[13px] text-muted">{meta}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

const head = 'eyebrow px-4 py-3 text-left'

/** Narrower screens: a table whose rows open the full order page. */
export function OrdersTable({ orders, storeSlug }: OrderRowsProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <caption className="sr-only">Orders</caption>
        <thead className="border-b border-border">
          <tr>
            <th className={head}>Order</th>
            <th className={head}>Customer</th>
            <th className={head}>Status</th>
            <th className={head}>Payment</th>
            <th className={`${head} text-right`}>Total</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-t border-well first:border-t-0">
              <th scope="row" className="px-4 py-3 text-left font-semibold">
                <Link
                  to="/manage/$storeSlug/orders/$orderId"
                  params={{ storeSlug, orderId: order.id }}
                  className="money text-foreground hover:text-accent-hover"
                >
                  #{order.orderNumber}
                </Link>
              </th>
              <td className="px-4 py-3">
                <span className="block">{order.customerName ?? 'Walk-in customer'}</span>
                <span className="block text-[13px] text-muted">
                  {formatShortDate(order.placedAt)}
                </span>
              </td>
              <td className="px-4 py-3">
                <OrderStatusBadge status={order.status} />
              </td>
              <td className="px-4 py-3">
                <PaymentBadge paymentStatus={order.paymentStatus} expiresAt={order.expiresAt} />
              </td>
              <td className="money px-4 py-3 text-right font-semibold">
                {formatCents(order.totalCents)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

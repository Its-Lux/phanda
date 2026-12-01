import { Link } from '@tanstack/react-router'

import { orderPlaceLabel } from '../lib/address'
import type { OrderToShip } from '../types'

interface OrdersToShipListProps {
  orders: OrderToShip[]
  selectedId: string | undefined
  storeSlug: string
}

const head = 'eyebrow px-4 py-3 text-left'

/** Confirmed orders with units still to ship. Pickup orders are listed but need no shipment. */
export function OrdersToShipList({ orders, selectedId, storeSlug }: OrdersToShipListProps) {
  return (
    <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
      <table className="w-full border-collapse text-sm">
        <caption className="sr-only">Orders to ship</caption>
        <thead className="border-b border-border">
          <tr>
            <th className={head}>Order</th>
            <th className={head}>Customer</th>
            <th className={head}>Progress</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => {
            const selected = order.id === selectedId
            const isPickup = order.fulfilmentType === 'pickup'
            const place = orderPlaceLabel(order)
            return (
              <tr
                key={order.id}
                className={`border-t border-well first:border-t-0 ${selected ? 'bg-accent-subtle' : ''}`}
              >
                <th scope="row" className="px-4 py-3 text-left font-semibold">
                  {isPickup ? (
                    <span className="money">#{order.orderNumber}</span>
                  ) : (
                    <Link
                      to="/manage/$storeSlug/shipments"
                      params={{ storeSlug }}
                      search={{ order: order.id }}
                      aria-current={selected ? 'true' : undefined}
                      className="money text-foreground hover:text-accent-hover"
                    >
                      #{order.orderNumber}
                      <span className="sr-only">, pack this order</span>
                    </Link>
                  )}
                </th>
                <td className="px-4 py-3">
                  <span className="block font-medium">
                    {order.customerName ?? 'Walk-in customer'}
                  </span>
                  {place && <span className="block text-[13px] text-muted">{place}</span>}
                </td>
                <td className="px-4 py-3 text-muted">
                  {isPickup ? (
                    'Pickup, no shipment needed'
                  ) : (
                    <span className="money">
                      {order.shippedUnits} of {order.orderedUnits} shipped
                    </span>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

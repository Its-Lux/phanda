import type { PackLine, ShipmentStatus } from '../types'

export interface OrderLineRow {
  id: string
  description: string
  quantity: number
  item_type: string
}

export interface OrderShipmentRow {
  display_number: string
  status: string
  items: { order_item_id: string; quantity: number }[]
}

/**
 * Works out, per product line, how many units are already in a shipment
 * and how many are left. Cancelled shipments give their units back; drafts
 * hold them, so the same units can't be put in two shipments.
 */
export function buildPackLines(lines: OrderLineRow[], shipments: OrderShipmentRow[]): PackLine[] {
  const live = shipments.filter((shipment) => shipment.status !== 'cancelled')
  return lines
    .filter((line) => line.item_type === 'product')
    .map((line) => {
      const holding = live.filter((shipment) =>
        shipment.items.some((item) => item.order_item_id === line.id),
      )
      const assigned = holding.reduce(
        (sum, shipment) =>
          sum +
          shipment.items
            .filter((item) => item.order_item_id === line.id)
            .reduce((lineSum, item) => lineSum + item.quantity, 0),
        0,
      )
      return {
        orderItemId: line.id,
        description: line.description,
        ordered: line.quantity,
        assigned,
        remaining: Math.max(0, line.quantity - assigned),
        inShipments: holding.map((shipment) => ({
          displayNumber: shipment.display_number,
          status: shipment.status as ShipmentStatus,
        })),
      }
    })
}

export const SHIPMENT_STATUS_LABELS: Record<ShipmentStatus, string> = {
  preparing: 'draft',
  shipped: 'in transit',
  delivered: 'delivered',
  cancelled: 'cancelled',
}

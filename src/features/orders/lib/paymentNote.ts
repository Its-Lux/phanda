import { formatDateTime } from './dates'
import type { OrderDetail } from '../types'

/** The line under the payment badge, such as "Paid in full, PayFast, 26 Oct, 16:05". */
export function paymentNote(order: OrderDetail, now: Date = new Date()): string | null {
  const received = order.payments
    .filter((payment) => payment.kind !== 'refund' && payment.receivedAt)
    .sort((a, b) => (b.receivedAt ?? '').localeCompare(a.receivedAt ?? ''))[0]
  if (order.paymentStatus === 'paid' && received?.receivedAt) {
    return `Paid in full \u00b7 ${received.provider} \u00b7 ${formatDateTime(received.receivedAt)}`
  }
  if (order.paymentStatus === 'partially_paid') return 'Part of the total has been paid.'
  if (order.paymentStatus === 'refunded') return 'Refunded in full.'
  if (order.paymentStatus === 'unpaid' && order.expiresAt) {
    const expired = new Date(order.expiresAt).getTime() < now.getTime()
    return expired
      ? `Payment window closed ${formatDateTime(order.expiresAt)}`
      : `Awaiting payment \u00b7 expires ${formatDateTime(order.expiresAt)}`
  }
  return null
}

/** "Delivery, Zone B", "Pickup, Rosebank studio" or "No delivery". */
export function fulfilmentLabel(order: OrderDetail): string {
  if (order.fulfilmentType === 'pickup') {
    return order.pickupName ? `Pickup \u00b7 ${order.pickupName}` : 'Pickup'
  }
  if (order.fulfilmentType === 'delivery') {
    return order.areaName ? `Delivery \u00b7 ${order.areaName}` : 'Delivery'
  }
  return 'No delivery chosen'
}

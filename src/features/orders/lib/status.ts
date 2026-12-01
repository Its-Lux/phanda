import type { BadgeVariant } from '@/shared/ui/Badge'

import type { OrderStatus, PaymentStatus } from '../types'

export const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  fulfilled: 'Fulfilled',
  cancelled: 'Cancelled',
  refunded: 'Refunded',
}

export const STATUS_BADGES: Record<OrderStatus, BadgeVariant> = {
  pending: 'pending',
  confirmed: 'confirmed',
  fulfilled: 'success',
  cancelled: 'neutral',
  refunded: 'refunded',
}

export type PaymentDisplay = PaymentStatus | 'expired'

export const PAYMENT_LABELS: Record<PaymentDisplay, string> = {
  unpaid: 'Unpaid',
  partially_paid: 'Part paid',
  paid: 'Paid',
  refunded: 'Refunded',
  expired: 'Expired',
}

export const PAYMENT_BADGES: Record<PaymentDisplay, BadgeVariant> = {
  unpaid: 'danger',
  partially_paid: 'pending',
  paid: 'success',
  refunded: 'refunded',
  expired: 'danger',
}

/** Unpaid orders whose payment window has closed show as Expired, as in the design. */
export function paymentDisplay(
  order: { paymentStatus: PaymentStatus; expiresAt: string | null },
  now: Date = new Date(),
): PaymentDisplay {
  if (
    order.paymentStatus === 'unpaid' &&
    order.expiresAt !== null &&
    new Date(order.expiresAt).getTime() < now.getTime()
  ) {
    return 'expired'
  }
  return order.paymentStatus
}

export interface Step {
  label: string
  state: 'done' | 'current' | 'upcoming'
}

/** The progress line at the top of an order: Pending, Confirmed, Fulfilled (and Refunded or Cancelled). */
export function statusSteps(status: OrderStatus): Step[] {
  if (status === 'cancelled') {
    return [
      { label: 'Pending', state: 'done' },
      { label: 'Cancelled', state: 'done' },
    ]
  }
  const labels = ['Pending', 'Confirmed', 'Fulfilled']
  if (status === 'refunded') labels.push('Refunded')
  const index = { pending: 0, confirmed: 1, fulfilled: 2, refunded: 3 }[status]
  const terminal = status === 'fulfilled' || status === 'refunded'
  return labels.map((label, i) => ({
    label,
    state: i < index || (i === index && terminal) ? 'done' : i === index ? 'current' : 'upcoming',
  }))
}

/** What each history entry says, by the status the order moved to. */
export const HISTORY_LABELS: Record<OrderStatus, string> = {
  pending: 'Placed',
  confirmed: 'Confirmed',
  fulfilled: 'Fulfilled',
  cancelled: 'Cancelled',
  refunded: 'Refunded',
}

export const SHIPMENT_LABELS: Record<string, { label: string; variant: BadgeVariant }> = {
  preparing: { label: 'Draft', variant: 'neutral' },
  shipped: { label: 'Shipped', variant: 'success' },
  delivered: { label: 'Delivered', variant: 'success' },
  cancelled: { label: 'Cancelled', variant: 'neutral' },
}

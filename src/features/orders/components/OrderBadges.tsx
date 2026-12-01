import { Badge } from '@/shared/ui/Badge'

import {
  PAYMENT_BADGES,
  PAYMENT_LABELS,
  STATUS_BADGES,
  STATUS_LABELS,
  paymentDisplay,
} from '../lib/status'
import type { OrderStatus, PaymentStatus } from '../types'

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return <Badge variant={STATUS_BADGES[status]}>{STATUS_LABELS[status]}</Badge>
}

export function PaymentBadge(props: { paymentStatus: PaymentStatus; expiresAt: string | null }) {
  const display = paymentDisplay(props)
  return <Badge variant={PAYMENT_BADGES[display]}>{PAYMENT_LABELS[display]}</Badge>
}

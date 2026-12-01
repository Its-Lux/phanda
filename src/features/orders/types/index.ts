import type { Enum } from '@/shared/types/database.overrides'

export type OrderStatus = Enum<'order_status'>
export type PaymentStatus = Enum<'payment_status'>
/** All orders, or one status: the chips above the list. */
export type StatusFilter = 'all' | OrderStatus

export interface OrdersSearch {
  status?: OrderStatus
  q?: string
  page?: number
  /** The order shown in the preview pane on wide screens. */
  selected?: string
}

export interface OrderListItem {
  id: string
  orderNumber: number
  status: OrderStatus
  paymentStatus: PaymentStatus
  totalCents: number
  placedAt: string
  expiresAt: string | null
  fulfilmentType: string
  customerName: string | null
  /** "3 of 5 shipped", "Pickup", "Delivery" or null. */
  fulfilmentShort: string | null
}

export interface OrderLine {
  id: string
  itemType: string
  description: string
  quantity: number
  unitPriceCents: number
  discountCents: number
  lineSubtotalCents: number
  lineTaxCents: number
  taxRateBps: number
  /** Units in shipments that have left (shipped or delivered). Products only. */
  shippedUnits: number
  /** Units in any shipment that isn't cancelled, drafts included. */
  assignedUnits: number
}

export interface OrderShipment {
  id: string
  displayNumber: string
  status: string
  carrier: string | null
  trackingUrl: string | null
  shippedAt: string | null
  deliveredAt: string | null
  units: number
}

export interface HistoryEntry {
  toStatus: OrderStatus
  fromStatus: OrderStatus | null
  changedAt: string
  reason: string | null
}

export interface PaymentEntry {
  amountCents: number
  provider: string
  kind: string
  status: string
  receivedAt: string | null
}

export interface OrderDetail {
  id: string
  orderNumber: number
  status: OrderStatus
  paymentStatus: PaymentStatus
  placedAt: string
  expiresAt: string | null
  cancellationReason: string | null
  notes: string | null
  fulfilmentType: string
  addressText: string | null
  areaName: string | null
  pickupName: string | null
  customer: { name: string | null; email: string | null; phone: string | null } | null
  subtotalCents: number
  taxCents: number
  totalCents: number
  amountPaidCents: number
  lines: OrderLine[]
  shipments: OrderShipment[]
  history: HistoryEntry[]
  payments: PaymentEntry[]
  invoiceCount: number
  bookingCount: number
}

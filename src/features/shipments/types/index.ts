import type { Enum } from '@/shared/types/database.overrides'

/** preparing (a draft) -> shipped -> delivered, or cancelled. */
export type ShipmentStatus = 'preparing' | 'shipped' | 'delivered' | 'cancelled'
export type FulfilmentType = 'none' | 'pickup' | 'delivery'
export type ShipmentsTab = 'to-ship' | 'in-transit' | 'delivered' | 'drafts'

/** The address copied onto an order when delivery was chosen. */
export interface AddressSnapshot {
  recipient_name?: string
  phone?: string
  address_line1?: string
  address_line2?: string
  suburb?: string
  city?: string
  province?: string
  postal_code?: string
  delivery_instructions?: string
}

/** A confirmed order, with how many of its units still need a shipment. */
export interface OrderToShip {
  id: string
  orderNumber: number
  status: Enum<'order_status'>
  fulfilmentType: FulfilmentType
  customerName: string | null
  areaName: string | null
  pickupName: string | null
  address: AddressSnapshot | null
  orderedUnits: number
  shippedUnits: number
  unassignedUnits: number
}

export interface ShipmentSummary {
  id: string
  displayNumber: string
  status: ShipmentStatus
  carrier: string | null
  trackingUrl: string | null
  createdAt: string
  shippedAt: string | null
  deliveredAt: string | null
  orderId: string
  orderNumber: number | null
  customerName: string | null
  units: number
}

/** One product line on an order, and how much of it is left to ship. */
export interface PackLine {
  orderItemId: string
  description: string
  ordered: number
  /** Units already in a shipment that isn't cancelled (drafts count too). */
  assigned: number
  remaining: number
  /** The shipments holding this line's units, for "In SH-000212, in transit". */
  inShipments: { displayNumber: string; status: ShipmentStatus }[]
}

export interface ShipmentsSearch {
  tab?: ShipmentsTab
  order?: string
}

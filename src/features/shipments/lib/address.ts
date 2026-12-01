import type { AddressSnapshot } from '../types'

/** "12 Rivonia Rd, Sandton, 2196" */
export function formatAddress(address: AddressSnapshot | null): string | null {
  if (!address) return null
  const parts = [
    address.address_line1,
    address.address_line2,
    address.suburb,
    address.city,
    address.postal_code,
  ]
    .map((part) => part?.trim())
    .filter((part): part is string => Boolean(part))
  return parts.length > 0 ? parts.join(', ') : null
}

/** Reads the address JSON from the database without trusting its shape. */
export function toAddressSnapshot(value: unknown): AddressSnapshot | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return null
  const source = value as Record<string, unknown>
  const text = (key: string) =>
    typeof source[key] === 'string' ? (source[key] as string) : undefined
  return {
    recipient_name: text('recipient_name'),
    phone: text('phone'),
    address_line1: text('address_line1'),
    address_line2: text('address_line2'),
    suburb: text('suburb'),
    city: text('city'),
    province: text('province'),
    postal_code: text('postal_code'),
    delivery_instructions: text('delivery_instructions'),
  }
}

/** "Sandton, Zone B" style label (joined with a middle dot), or null. */
export function orderPlaceLabel(order: {
  fulfilmentType: string
  address: AddressSnapshot | null
  areaName: string | null
  pickupName: string | null
}): string | null {
  if (order.fulfilmentType === 'pickup') {
    return order.pickupName ? `Pickup \u00b7 ${order.pickupName}` : 'Pickup'
  }
  const place = order.address?.suburb ?? order.address?.city
  return [place, order.areaName].filter(Boolean).join(' \u00b7 ') || null
}

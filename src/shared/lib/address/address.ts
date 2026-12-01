/** The address copied onto an order or booking (private.address_snapshot). */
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

const KEYS = [
  'recipient_name',
  'phone',
  'address_line1',
  'address_line2',
  'suburb',
  'city',
  'province',
  'postal_code',
  'delivery_instructions',
] as const

/** Reads the address JSON from the database without trusting its shape. */
export function toAddressSnapshot(value: unknown): AddressSnapshot | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return null
  const source = value as Record<string, unknown>
  const result: AddressSnapshot = {}
  for (const key of KEYS) {
    const field = source[key]
    if (typeof field === 'string' && field.trim()) result[key] = field.trim()
  }
  return result
}

/** "12 Rivonia Rd, Sandton, 2196", or null when there is nothing to show. */
export function formatAddress(address: AddressSnapshot | null): string | null {
  if (!address) return null
  const parts = [
    address.address_line1,
    address.address_line2,
    address.suburb,
    address.city,
    address.postal_code,
  ].filter((part): part is string => Boolean(part))
  return parts.length > 0 ? parts.join(', ') : null
}

/** Couriers offered as suggestions; any other name can be typed. */
export const CARRIER_SUGGESTIONS = [
  'The Courier Guy',
  'Aramex',
  'PostNet',
  'Pargo',
  'Courier It',
  'DSV',
  'Own delivery',
] as const

/**
 * Checks an optional tracking link. The backend only accepts https:// links,
 * so this says so before saving rather than after.
 */
export function trackingUrlProblem(value: string): string | null {
  const url = value.trim()
  if (!url) return null
  if (!url.toLowerCase().startsWith('https://')) return 'Tracking links must start with https://'
  try {
    const parsed = new URL(url)
    return parsed.hostname.includes('.') ? null : 'Enter the full tracking link.'
  } catch {
    return 'Enter the full tracking link.'
  }
}

/** One line of a shipment: an order line and how many of its units to send. */
export interface ShipmentLineInput {
  orderItemId: string
  quantity: number
}

/**
 * The p_lines value create_shipment expects. ASSUMPTION: an array of
 * { order_item_id, quantity }. Check it against the function definition
 * (see the step notes); this is the only place to change if it differs.
 */
export function toShipmentLinesJson(lines: ShipmentLineInput[]) {
  return lines
    .filter((line) => line.quantity > 0)
    .map((line) => ({ order_item_id: line.orderItemId, quantity: line.quantity }))
}

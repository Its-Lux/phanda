import type { OrderDetail } from '../types'

export interface OrderActions {
  canConfirm: boolean
  canMarkFulfilled: boolean
  canShip: boolean
  canCancel: boolean
  /** Why Cancel is shown but blocked, in the design's wording. */
  cancelBlockedReason: string | null
  /** Shown instead of actions on closed orders. */
  closedNote: string | null
}

export const PARTIAL_SHIP_BLOCK =
  "Partially shipped orders can't be cancelled. Create a return for the shipped items instead."

/**
 * Which actions an order offers. These mirror the backend's rules so
 * people see why something isn't possible; the backend still enforces them.
 * pending -> confirmed | cancelled; confirmed -> fulfilled | cancelled.
 */
export function orderActions(order: OrderDetail, canEdit: boolean): OrderActions {
  const productUnits = order.lines
    .filter((line) => line.itemType === 'product')
    .reduce((sum, line) => sum + line.quantity, 0)
  const shipped = order.lines.reduce((sum, line) => sum + line.shippedUnits, 0)
  const open = order.status === 'pending' || order.status === 'confirmed'
  const blocked = open && shipped > 0

  let closedNote: string | null = null
  if (order.status === 'cancelled') {
    closedNote = order.cancellationReason
      ? `Cancelled: ${order.cancellationReason}`
      : 'This order was cancelled.'
  } else if (order.status === 'refunded') {
    closedNote = 'Closed. Refunded in full.'
  }

  return {
    canConfirm: canEdit && order.status === 'pending',
    canMarkFulfilled: canEdit && order.status === 'confirmed',
    canShip:
      canEdit &&
      order.status === 'confirmed' &&
      order.fulfilmentType !== 'pickup' &&
      productUnits > 0 &&
      unassignedUnits(order) > 0,
    canCancel: canEdit && open && !blocked,
    cancelBlockedReason: canEdit && blocked ? PARTIAL_SHIP_BLOCK : null,
    closedNote,
  }
}

/** Product units not in any live shipment yet (drafts hold units too). */
function unassignedUnits(order: OrderDetail): number {
  return order.lines
    .filter((line) => line.itemType === 'product')
    .reduce((sum, line) => sum + Math.max(0, line.quantity - line.assignedUnits), 0)
}

/** "082 *** 4410": enough to recognise a number without showing all of it. */
export function maskPhone(phone: string | null): string | null {
  if (!phone) return null
  const digits = phone.replace(/\D/g, '')
  if (digits.length < 7) return phone
  return `${digits.slice(0, 3)} *** ${digits.slice(-4)}`
}

/** "VAT 15%" when every line has the same rate, otherwise "VAT". */
export function vatLabel(order: OrderDetail): string {
  const rates = new Set(order.lines.map((line) => line.taxRateBps))
  const [only] = [...rates]
  return rates.size === 1 && only !== undefined && only > 0 ? `VAT ${only / 100}%` : 'VAT'
}

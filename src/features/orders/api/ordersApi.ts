import { formatAddress, toAddressSnapshot } from '@/shared/lib/address'
import { supabase, toDatabaseError, unwrap } from '@/shared/lib/supabase'

import type { OrderDetail, OrderListItem, OrderStatus, PaymentStatus, StatusFilter } from '../types'

export const PAGE_SIZE = 25

const LIST_COLUMNS = `id, order_number, status, payment_status, total_cents, placed_at, expires_at, fulfilment_type`

export interface ListOrdersInput {
  storeId: string
  status: StatusFilter
  query: string
  page: number
}

export interface OrdersPage {
  rows: OrderListItem[]
  total: number
}

const LEFT = new Set(['shipped', 'delivered'])

/** Searches by order number when the text is a number, otherwise by customer name. */
function searchKind(query: string): 'none' | 'number' | 'name' {
  const trimmed = query.trim().replace(/^#/, '')
  if (!trimmed) return 'none'
  return /^\d{1,9}$/.test(trimmed) ? 'number' : 'name'
}

export const ordersApi = {
  /**
   * One page of orders, newest first. Orders grow without limit, so paging
   * and filtering happen in the database, unlike the catalogue.
   */
  list: async ({ storeId, status, query, page }: ListOrdersInput): Promise<OrdersPage> => {
    const kind = searchKind(query)
    const from = (page - 1) * PAGE_SIZE
    // An inner join lets the database filter by the customer's name
    const customer =
      kind === 'name' ? 'customer:customers!inner(full_name)' : 'customer:customers(full_name)'
    let request = supabase
      .from('orders')
      .select(`${LIST_COLUMNS}, ${customer}`, { count: 'exact' })
      .eq('tenant_id', storeId)
      .order('placed_at', { ascending: false })
      .range(from, from + PAGE_SIZE - 1)
    if (status !== 'all') request = request.eq('status', status)
    if (kind === 'number')
      request = request.eq('order_number', Number(query.trim().replace(/^#/, '')))
    if (kind === 'name') {
      // Escape the wildcard characters so they're matched literally
      const safe = query.trim().replace(/[%_\\]/g, (char) => `\\${char}`)
      request = request.ilike('customer.full_name', `%${safe}%`)
    }

    const { data, error, count } = await request
    if (error) throw toDatabaseError(error)

    const ids = data.map((row) => row.id)
    const progress =
      ids.length === 0
        ? []
        : await unwrap(
            supabase
              .from('order_fulfilment_progress')
              .select('order_id, ordered_units, shipped_units')
              .eq('tenant_id', storeId)
              .in('order_id', ids),
          )
    const byOrder = new Map(progress.map((row) => [row.order_id, row]))

    return {
      total: count ?? 0,
      rows: data.map((row) => {
        const shipping = byOrder.get(row.id)
        const ordered = shipping?.ordered_units ?? 0
        const shipped = shipping?.shipped_units ?? 0
        let fulfilmentShort: string | null = null
        if (row.fulfilment_type === 'pickup') fulfilmentShort = 'Pickup'
        else if (ordered > 0 && shipped > 0) fulfilmentShort = `${shipped} of ${ordered} shipped`
        else if (row.fulfilment_type === 'delivery') fulfilmentShort = 'Delivery'
        return {
          id: row.id,
          orderNumber: row.order_number,
          status: row.status,
          paymentStatus: row.payment_status,
          totalCents: row.total_cents,
          placedAt: row.placed_at,
          expiresAt: row.expires_at,
          fulfilmentType: row.fulfilment_type,
          customerName: row.customer?.full_name ?? null,
          fulfilmentShort,
        }
      }),
    }
  },

  /** How many orders have each status, for the chips. Counted in the database. */
  statusCounts: async (storeId: string): Promise<Record<StatusFilter, number>> => {
    const filters: StatusFilter[] = [
      'all',
      'pending',
      'confirmed',
      'fulfilled',
      'cancelled',
      'refunded',
    ]
    const counts = await Promise.all(
      filters.map(async (filter) => {
        let request = supabase
          .from('orders')
          .select('id', { count: 'exact', head: true })
          .eq('tenant_id', storeId)
        if (filter !== 'all') request = request.eq('status', filter)
        const { count, error } = await request
        if (error) throw toDatabaseError(error)
        return [filter, count ?? 0] as const
      }),
    )
    return Object.fromEntries(counts) as Record<StatusFilter, number>
  },

  /** Everything the order page shows, in one request. */
  get: async (storeId: string, orderId: string): Promise<OrderDetail | null> => {
    const row = await unwrap(
      supabase
        .from('orders')
        .select(
          `id, order_number, status, payment_status, placed_at, expires_at, cancellation_reason, notes,
           fulfilment_type, delivery_address, subtotal_cents, tax_cents, total_cents, amount_paid_cents,
           customer:customers(full_name, email, phone),
           area:service_areas(name),
           pickup:locations(name),
           lines:order_items(id, item_type, description, quantity, unit_price_cents, discount_cents,
                             line_subtotal_cents, line_tax_cents, tax_rate_bps),
           shipments(id, display_number, status, carrier, tracking_url, shipped_at, delivered_at,
                     items:shipment_items(order_item_id, quantity)),
           history:order_status_history(from_status, to_status, changed_at, reason),
           payments(amount_cents, provider, kind, status, received_at),
           invoices(id),
           bookings(id)`,
        )
        .eq('tenant_id', storeId)
        .eq('id', orderId)
        .maybeSingle(),
    )
    if (!row) return null

    const live = row.shipments.filter((shipment) => shipment.status !== 'cancelled')
    const unitsFor = (lineId: string, shipments: typeof live) =>
      shipments.reduce(
        (sum, shipment) =>
          sum +
          shipment.items
            .filter((item) => item.order_item_id === lineId)
            .reduce((itemSum, item) => itemSum + item.quantity, 0),
        0,
      )
    const left = live.filter((shipment) => LEFT.has(shipment.status))

    return {
      id: row.id,
      orderNumber: row.order_number,
      status: row.status as OrderStatus,
      paymentStatus: row.payment_status as PaymentStatus,
      placedAt: row.placed_at,
      expiresAt: row.expires_at,
      cancellationReason: row.cancellation_reason,
      notes: row.notes,
      fulfilmentType: row.fulfilment_type,
      addressText: formatAddress(toAddressSnapshot(row.delivery_address)),
      areaName: row.area?.name ?? null,
      pickupName: row.pickup?.name ?? null,
      customer: row.customer
        ? { name: row.customer.full_name, email: row.customer.email, phone: row.customer.phone }
        : null,
      subtotalCents: row.subtotal_cents,
      taxCents: row.tax_cents,
      totalCents: row.total_cents,
      amountPaidCents: row.amount_paid_cents,
      lines: row.lines.map((line) => ({
        id: line.id,
        itemType: line.item_type,
        description: line.description,
        quantity: line.quantity,
        unitPriceCents: line.unit_price_cents,
        discountCents: line.discount_cents,
        lineSubtotalCents: line.line_subtotal_cents,
        lineTaxCents: line.line_tax_cents,
        taxRateBps: line.tax_rate_bps,
        shippedUnits: line.item_type === 'product' ? unitsFor(line.id, left) : 0,
        assignedUnits: line.item_type === 'product' ? unitsFor(line.id, live) : 0,
      })),
      shipments: row.shipments.map((shipment) => ({
        id: shipment.id,
        displayNumber: shipment.display_number,
        status: shipment.status,
        carrier: shipment.carrier,
        trackingUrl: shipment.tracking_url,
        shippedAt: shipment.shipped_at,
        deliveredAt: shipment.delivered_at,
        units: shipment.items.reduce((sum, item) => sum + item.quantity, 0),
      })),
      history: row.history
        .map((entry) => ({
          toStatus: entry.to_status as OrderStatus,
          fromStatus: entry.from_status as OrderStatus | null,
          changedAt: entry.changed_at,
          reason: entry.reason,
        }))
        .sort((a, b) => b.changedAt.localeCompare(a.changedAt)),
      payments: row.payments.map((payment) => ({
        amountCents: payment.amount_cents,
        provider: payment.provider,
        kind: payment.kind,
        status: payment.status,
        receivedAt: payment.received_at,
      })),
      invoiceCount: row.invoices.length,
      bookingCount: row.bookings.length,
    }
  },

  /** Staff may change only status and notes; the backend checks each move is allowed. */
  setStatus: async (storeId: string, orderId: string, status: 'confirmed' | 'fulfilled') => {
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('tenant_id', storeId)
      .eq('id', orderId)
    if (error) throw toDatabaseError(error)
  },

  /** Cancels through the backend, which returns stock and releases bookings. */
  cancel: async (orderId: string, reason: string) => {
    const { error } = await supabase.rpc('cancel_order', {
      p_order_id: orderId,
      p_reason: reason.trim() || undefined,
    })
    if (error) throw toDatabaseError(error)
  },
}

import { supabase, toDatabaseError, unwrap } from '@/shared/lib/supabase'

import { toAddressSnapshot } from '../lib/address'
import { buildPackLines } from '../lib/packLines'
import { type ShipmentLineInput, toShipmentLinesJson } from '../lib/tracking'
import type {
  FulfilmentType,
  OrderToShip,
  PackLine,
  ShipmentStatus,
  ShipmentSummary,
} from '../types'

export interface CreateShipmentInput {
  orderId: string
  lines: ShipmentLineInput[]
  carrier: string
  trackingUrl: string
  notes: string
  /** true: create and mark shipped. false: save as a draft. */
  shipNow: boolean
}

export const shipmentsApi = {
  /**
   * Confirmed orders that still have product units without a shipment.
   * Progress comes from the order_fulfilment_progress view, which can't be
   * joined in the same request, so it is fetched alongside and merged.
   */
  listOrdersToShip: async (storeId: string): Promise<OrderToShip[]> => {
    const orders = await unwrap(
      supabase
        .from('orders')
        .select(
          `id, order_number, status, fulfilment_type, delivery_address,
           customer:customers(full_name),
           area:service_areas(name),
           pickup:locations(name)`,
        )
        .eq('tenant_id', storeId)
        .eq('status', 'confirmed')
        .order('placed_at')
        .limit(200),
    )
    if (orders.length === 0) return []

    const progress = await unwrap(
      supabase
        .from('order_fulfilment_progress')
        .select('order_id, ordered_units, shipped_units, unassigned_units')
        .eq('tenant_id', storeId)
        .in(
          'order_id',
          orders.map((order) => order.id),
        ),
    )
    const byOrder = new Map(progress.map((row) => [row.order_id, row]))

    return orders
      .map((order) => {
        const row = byOrder.get(order.id)
        const address = toAddressSnapshot(order.delivery_address)
        return {
          id: order.id,
          orderNumber: order.order_number,
          status: order.status,
          fulfilmentType: order.fulfilment_type as FulfilmentType,
          customerName: order.customer?.full_name ?? null,
          areaName: order.area?.name ?? null,
          pickupName: order.pickup?.name ?? null,
          address,
          orderedUnits: row?.ordered_units ?? 0,
          shippedUnits: row?.shipped_units ?? 0,
          unassignedUnits: row?.unassigned_units ?? 0,
        }
      })
      .filter((order) => order.unassignedUnits > 0)
  },

  /** Recent shipments that aren't cancelled, newest first. */
  listShipments: async (storeId: string): Promise<ShipmentSummary[]> => {
    const rows = await unwrap(
      supabase
        .from('shipments')
        .select(
          `id, display_number, status, carrier, tracking_url, created_at, shipped_at, delivered_at, order_id,
           order:orders(order_number, customer:customers(full_name)),
           items:shipment_items(quantity)`,
        )
        .eq('tenant_id', storeId)
        .neq('status', 'cancelled')
        .order('created_at', { ascending: false })
        .limit(200),
    )
    return rows.map((row) => ({
      id: row.id,
      displayNumber: row.display_number,
      status: row.status as ShipmentStatus,
      carrier: row.carrier,
      trackingUrl: row.tracking_url,
      createdAt: row.created_at,
      shippedAt: row.shipped_at,
      deliveredAt: row.delivered_at,
      orderId: row.order_id,
      orderNumber: row.order?.order_number ?? null,
      customerName: row.order?.customer?.full_name ?? null,
      units: row.items.reduce((sum, item) => sum + item.quantity, 0),
    }))
  },

  /** An order's product lines with what's left to ship on each. */
  getPackLines: async (storeId: string, orderId: string): Promise<PackLine[]> => {
    const [lines, shipments] = await Promise.all([
      unwrap(
        supabase
          .from('order_items')
          .select('id, description, quantity, item_type')
          .eq('tenant_id', storeId)
          .eq('order_id', orderId)
          .order('id'),
      ),
      unwrap(
        supabase
          .from('shipments')
          .select('display_number, status, items:shipment_items(order_item_id, quantity)')
          .eq('tenant_id', storeId)
          .eq('order_id', orderId),
      ),
    ])
    return buildPackLines(lines, shipments)
  },

  /** The backend checks quantities, the https rule and fulfils the order when complete. */
  create: async (input: CreateShipmentInput): Promise<void> => {
    const { error } = await supabase.rpc('create_shipment', {
      p_order_id: input.orderId,
      p_lines: toShipmentLinesJson(input.lines),
      p_carrier: input.carrier.trim() || undefined,
      p_tracking_url: input.trackingUrl.trim() || undefined,
      p_notes: input.notes.trim() || undefined,
      p_ship_now: input.shipNow,
    })
    if (error) throw toDatabaseError(error)
  },

  markShipped: async (shipmentId: string): Promise<void> => {
    const { error } = await supabase.rpc('mark_shipment_shipped', { p_shipment_id: shipmentId })
    if (error) throw toDatabaseError(error)
  },

  markDelivered: async (shipmentId: string): Promise<void> => {
    const { error } = await supabase.rpc('mark_shipment_delivered', { p_shipment_id: shipmentId })
    if (error) throw toDatabaseError(error)
  },

  cancel: async (shipmentId: string): Promise<void> => {
    const { error } = await supabase.rpc('cancel_shipment', { p_shipment_id: shipmentId })
    if (error) throw toDatabaseError(error)
  },
}

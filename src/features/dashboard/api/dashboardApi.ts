import type { PostgrestError } from '@supabase/supabase-js'

import { supabase, toDatabaseError, unwrap } from '@/shared/lib/supabase'

import type { DateRange, TrendGrouping } from '../lib/period'
import type { BookingsSummary, Kpis, SalesPoint, TodoSummary, TopItem } from '../types'

/** The same "low stock" line as the catalogue list. */
export const LOW_STOCK_LEVEL = 5

function countOf(result: { count: number | null; error: PostgrestError | null }): number {
  if (result.error) throw toDatabaseError(result.error)
  return result.count ?? 0
}

export const dashboardApi = {
  /**
   * Sales, orders and average order value for a period, from the backend's
   * own reporting function (owners and admins only). Dates are inclusive
   * and in the store's timezone.
   */
  kpis: async (storeId: string, range: DateRange): Promise<Kpis> => {
    const rows = await unwrap(
      supabase.rpc('dashboard_kpis', {
        p_tenant_id: storeId,
        p_from: range.from,
        p_to: range.to,
        p_low_stock_level: LOW_STOCK_LEVEL,
      }),
    )
    const row = rows[0]
    return {
      totalCents: row?.total_cents ?? 0,
      orders: row?.orders ?? 0,
      averageOrderCents: row?.average_order_cents ?? 0,
      refundsOwedNowCents: row?.refunds_owed_now_cents ?? 0,
    }
  },

  /** Net sales (excl. VAT) per day, week or month. */
  salesSeries: async (
    storeId: string,
    range: DateRange,
    grouping: TrendGrouping,
  ): Promise<SalesPoint[]> => {
    const rows = await unwrap(
      supabase.rpc('sales_summary', {
        p_tenant_id: storeId,
        p_from: range.from,
        p_to: range.to,
        p_group_by: grouping,
      }),
    )
    return rows
      .map((row) => ({ periodStart: row.period_start, netSalesCents: row.net_sales_cents }))
      .sort((a, b) => a.periodStart.localeCompare(b.periodStart))
  },

  topItems: async (storeId: string, range: DateRange): Promise<TopItem[]> => {
    const rows = await unwrap(
      supabase.rpc('top_items', {
        p_tenant_id: storeId,
        p_from: range.from,
        p_to: range.to,
        p_limit: 4,
      }),
    )
    return rows.map((row) => ({
      id: row.item_id,
      name: row.name,
      kind: row.kind,
      revenueExclCents: row.net_revenue_excl_cents,
      units: row.net_units,
    }))
  },

  /**
   * The to-do list, from tables every staff role can read, so members see
   * it too. Refunds owed are money matters, so they're fetched only for
   * owners and admins.
   */
  todo: async (storeId: string, includeRefunds: boolean, now: Date): Promise<TodoSummary> => {
    const inADay = new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString()
    const [toShip, expiring, lowStock, refunds] = await Promise.all([
      supabase
        .from('order_fulfilment_progress')
        .select('order_id', { count: 'exact', head: true })
        .eq('tenant_id', storeId)
        .eq('status', 'confirmed')
        .gt('unassigned_units', 0),
      supabase
        .from('orders')
        .select('id, order_number, expires_at', { count: 'exact' })
        .eq('tenant_id', storeId)
        .eq('status', 'pending')
        .eq('payment_status', 'unpaid')
        .gt('expires_at', now.toISOString())
        .lt('expires_at', inADay)
        .order('expires_at')
        .limit(1),
      supabase
        .from('product_variants')
        .select('sku, name, product:products(name)', { count: 'exact' })
        .eq('tenant_id', storeId)
        .eq('is_active', true)
        .eq('track_inventory', true)
        .lte('stock_on_hand', LOW_STOCK_LEVEL)
        .order('stock_on_hand')
        .limit(1),
      includeRefunds
        ? supabase
            .from('refunds_due')
            .select('order_id, refund_due_cents')
            .eq('tenant_id', storeId)
            .gt('refund_due_cents', 0)
            .limit(200)
        : Promise.resolve(null),
    ])

    if (expiring.error) throw toDatabaseError(expiring.error)
    if (lowStock.error) throw toDatabaseError(lowStock.error)
    if (refunds?.error) throw toDatabaseError(refunds.error)

    const firstOrder = expiring.data[0]
    const firstVariant = lowStock.data[0]
    return {
      toShipCount: countOf(toShip),
      expiring: {
        count: expiring.count ?? 0,
        first:
          firstOrder && firstOrder.expires_at
            ? {
                id: firstOrder.id,
                orderNumber: firstOrder.order_number,
                expiresAt: firstOrder.expires_at,
              }
            : null,
      },
      lowStock: {
        count: lowStock.count ?? 0,
        firstName: firstVariant
          ? [firstVariant.product?.name, firstVariant.name].filter(Boolean).join(' ')
          : null,
      },
      refunds: refunds
        ? {
            count: refunds.data.length,
            totalCents: refunds.data.reduce((sum, row) => sum + (row.refund_due_cents ?? 0), 0),
          }
        : null,
    }
  },

  /**
   * Bookings from the start of today to seven days out. The day boundaries
   * are the store's, so the browser fetches a little either side and the
   * page picks today's by the store's date.
   */
  bookings: async (
    storeId: string,
    now: Date,
    isToday: (iso: string) => boolean,
  ): Promise<BookingsSummary> => {
    const from = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString()
    const to = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString()
    const rows = await unwrap(
      supabase
        .from('bookings')
        .select(
          `id, starts_at, ends_at,
           service:services(name),
           customer:customers(full_name),
           resource:resources(name)`,
        )
        .eq('tenant_id', storeId)
        .in('status', ['pending', 'confirmed'])
        .gte('starts_at', from)
        .lt('starts_at', to)
        .order('starts_at')
        .limit(500),
    )
    const today = rows.filter((row) => isToday(row.starts_at))
    return {
      today: today.map((row) => ({
        id: row.id,
        startsAt: row.starts_at,
        endsAt: row.ends_at,
        serviceName: row.service?.name ?? 'Booking',
        customerName: row.customer?.full_name ?? null,
        resourceName: row.resource?.name ?? null,
      })),
      nextSevenDays: rows.filter(
        (row) => isToday(row.starts_at) || new Date(row.starts_at).getTime() >= now.getTime(),
      ).length,
    }
  },
}

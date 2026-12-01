import { supabase, unwrap } from '@/shared/lib/supabase'

import type { DateRange, Grouping, SalesRow, TopItemRow, VatRow } from '../types'

/**
 * Everything here comes from the backend's reporting functions (owners and
 * admins only). Dates are calendar dates in the store's timezone; a sale
 * counts on the day it was confirmed.
 */
export const reportsApi = {
  sales: async (storeId: string, range: DateRange, grouping: Grouping): Promise<SalesRow[]> => {
    const rows = await unwrap(
      supabase.rpc('sales_summary', {
        p_tenant_id: storeId,
        p_from: range.from,
        p_to: range.to,
        p_group_by: grouping,
      }),
    )
    return rows
      .map((row) => ({
        periodStart: row.period_start,
        orders: row.orders,
        grossCents: row.gross_cents,
        discountCents: row.discount_cents,
        returnsCents: row.returns_cents,
        netCents: row.net_sales_cents,
      }))
      .sort((a, b) => a.periodStart.localeCompare(b.periodStart))
  },

  /** Invoice basis, per VAT rate: invoices and credit notes count when issued. */
  vat: async (storeId: string, range: DateRange): Promise<VatRow[]> => {
    const rows = await unwrap(
      supabase.rpc('vat_report', { p_tenant_id: storeId, p_from: range.from, p_to: range.to }),
    )
    return rows
      .map((row) => ({
        rateBps: row.tax_rate_bps,
        invoicedExclCents: row.invoiced_excl_cents,
        invoicedVatCents: row.invoiced_vat_cents,
        creditedExclCents: row.credited_excl_cents,
        creditedVatCents: row.credited_vat_cents,
        netExclCents: row.net_excl_cents,
        netVatCents: row.net_vat_cents,
      }))
      .sort((a, b) => b.rateBps - a.rateBps)
  },

  topItems: async (storeId: string, range: DateRange): Promise<TopItemRow[]> => {
    const rows = await unwrap(
      supabase.rpc('top_items', {
        p_tenant_id: storeId,
        p_from: range.from,
        p_to: range.to,
        p_limit: 25,
      }),
    )
    return rows.map((row) => ({
      id: row.item_id,
      name: row.name,
      kind: row.kind,
      unitsSold: row.units_sold,
      unitsReturned: row.units_returned,
      revenueExclCents: row.revenue_excl_cents,
      netRevenueExclCents: row.net_revenue_excl_cents,
    }))
  },

  /** Stores that aren't VAT-registered get no VAT report. */
  vatRegistered: async (storeId: string): Promise<boolean> => {
    const row = await unwrap(
      supabase.from('tenants').select('vat_registered').eq('id', storeId).maybeSingle(),
    )
    return row?.vat_registered ?? false
  },
}

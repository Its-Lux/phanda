export type ReportTab = 'sales' | 'vat' | 'items'
export type RangePreset =
  'today' | 'last7' | 'this-month' | 'last-month' | 'vat-period' | 'tax-year' | 'custom'
export type Grouping = 'day' | 'week' | 'month'

export interface ReportsSearch {
  tab?: ReportTab
  range?: RangePreset
  /** Only for a custom range: "2026-09-01". */
  from?: string
  to?: string
  group?: Grouping
}

export interface DateRange {
  from: string
  to: string
}

export interface SalesRow {
  periodStart: string
  orders: number
  grossCents: number
  discountCents: number
  returnsCents: number
  netCents: number
}

export interface VatRow {
  rateBps: number
  invoicedExclCents: number
  invoicedVatCents: number
  creditedExclCents: number
  creditedVatCents: number
  netExclCents: number
  netVatCents: number
}

export interface TopItemRow {
  id: string
  name: string
  kind: string
  unitsSold: number
  unitsReturned: number
  revenueExclCents: number
  netRevenueExclCents: number
}

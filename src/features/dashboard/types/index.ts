export interface Kpis {
  totalCents: number
  orders: number
  averageOrderCents: number
  refundsOwedNowCents: number
}

export interface SalesPoint {
  periodStart: string
  netSalesCents: number
}

export interface TopItem {
  id: string
  name: string
  kind: string
  revenueExclCents: number
  units: number
}

export interface TodayBooking {
  id: string
  startsAt: string
  endsAt: string
  serviceName: string
  customerName: string | null
  resourceName: string | null
}

export interface TodoSummary {
  toShipCount: number
  expiring: { count: number; first: { id: string; orderNumber: number; expiresAt: string } | null }
  lowStock: { count: number; firstName: string | null }
  /** Only loaded for owners and admins, who can see money owed. */
  refunds: { count: number; totalCents: number } | null
}

export interface BookingsSummary {
  today: TodayBooking[]
  nextSevenDays: number
}

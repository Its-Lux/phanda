import type { Enum } from '@/shared/types/database.overrides'

export type FinanceTab = 'invoices' | 'credit-notes' | 'returns' | 'refunds'
export type InvoiceStatusFilter = 'all' | 'issued' | 'paid' | 'overdue' | 'credited' | 'void'

export interface FinanceSearch {
  tab?: FinanceTab
  q?: string
  status?: InvoiceStatusFilter
  /** "2026-10": invoices issued in that month, in the store's timezone. */
  month?: string
  page?: number
}

export interface InvoiceRow {
  id: string
  displayNumber: string
  documentType: string | null
  status: Enum<'invoice_status'>
  orderId: string
  orderNumber: number | null
  customerName: string | null
  issuedAt: string | null
  subtotalCents: number
  taxCents: number
  totalCents: number
  creditedCents: number
  fullyCredited: boolean
  overdue: boolean
}

export interface RefundDueRow {
  orderId: string
  orderNumber: number | null
  customerName: string | null
  dueCents: number
  paidCents: number
}

import { supabase, toDatabaseError, unwrap } from '@/shared/lib/supabase'

import { monthBounds } from '../lib/months'
import type { InvoiceRow, InvoiceStatusFilter, RefundDueRow } from '../types'

export const PAGE_SIZE = 25

export interface ListInvoicesInput {
  storeId: string
  timeZone: string
  query: string
  status: InvoiceStatusFilter
  month: string | undefined
  page: number
}

export interface RecordRefundInput {
  orderId: string
  amountCents: number
  reason: string
  reference: string
  provider: string
}

/**
 * "INV-004421" or "4421" finds that invoice, "#10490" finds the order's
 * invoices, anything else searches the customer's name.
 */
function searchKind(query: string): { kind: 'none' | 'invoice' | 'order' | 'name'; value: string } {
  const text = query.trim()
  if (!text) return { kind: 'none', value: '' }
  const invoice = /^inv-?0*(\d{1,9})$/i.exec(text) ?? /^0*(\d{1,9})$/.exec(text)
  if (invoice?.[1]) return { kind: 'invoice', value: invoice[1] }
  const order = /^#(\d{1,9})$/.exec(text)
  if (order?.[1]) return { kind: 'order', value: order[1] }
  return { kind: 'name', value: text.replace(/[%_\\]/g, (char) => `\\${char}`) }
}

export const financeApi = {
  /** One page of issued invoices, newest first, from the invoice_summaries view. */
  listInvoices: async (
    input: ListInvoicesInput,
  ): Promise<{ rows: InvoiceRow[]; total: number }> => {
    const search = searchKind(input.query)
    const from = (input.page - 1) * PAGE_SIZE
    const customer =
      search.kind === 'name'
        ? 'customer:customers!inner(full_name)'
        : 'customer:customers(full_name)'
    let request = supabase
      .from('invoice_summaries')
      .select(
        `id, display_number, document_type, status, order_id, order_number, issued_at,
         subtotal_cents, tax_cents, total_cents, credited_total_cents, fully_credited, overdue,
         ${customer}`,
        { count: 'exact' },
      )
      .eq('tenant_id', input.storeId)
      .neq('status', 'draft')
      .order('issued_at', { ascending: false })
      .range(from, from + PAGE_SIZE - 1)

    if (input.status === 'issued') request = request.eq('status', 'issued')
    if (input.status === 'paid') request = request.eq('status', 'paid')
    if (input.status === 'void') request = request.eq('status', 'void')
    if (input.status === 'overdue') request = request.eq('overdue', true)
    if (input.status === 'credited') request = request.gt('credited_total_cents', 0)
    if (input.month) {
      const bounds = monthBounds(input.month, input.timeZone)
      request = request.gte('issued_at', bounds.from).lt('issued_at', bounds.to)
    }
    if (search.kind === 'invoice') request = request.eq('invoice_number', Number(search.value))
    if (search.kind === 'order') request = request.eq('order_number', Number(search.value))
    if (search.kind === 'name') request = request.ilike('customer.full_name', `%${search.value}%`)

    const { data, error, count } = await request
    if (error) throw toDatabaseError(error)
    return {
      total: count ?? 0,
      rows: data.map((row) => ({
        id: row.id ?? '',
        displayNumber: row.display_number ?? '',
        documentType: row.document_type,
        status: row.status ?? 'issued',
        orderId: row.order_id ?? '',
        orderNumber: row.order_number,
        customerName: row.customer?.full_name ?? null,
        issuedAt: row.issued_at,
        subtotalCents: row.subtotal_cents ?? 0,
        taxCents: row.tax_cents ?? 0,
        totalCents: row.total_cents ?? 0,
        creditedCents: row.credited_total_cents ?? 0,
        fullyCredited: row.fully_credited ?? false,
        overdue: row.overdue ?? false,
      })),
    }
  },

  /** Orders where the store owes the customer money back, largest first. */
  listRefundsDue: async (storeId: string): Promise<RefundDueRow[]> => {
    const rows = await unwrap(
      supabase
        .from('refunds_due')
        .select(
          'order_id, order_number, refund_due_cents, amount_paid_cents, customer:customers(full_name)',
        )
        .eq('tenant_id', storeId)
        .gt('refund_due_cents', 0)
        .order('refund_due_cents', { ascending: false })
        .limit(200),
    )
    return rows.map((row) => ({
      orderId: row.order_id ?? '',
      orderNumber: row.order_number,
      customerName: row.customer?.full_name ?? null,
      dueCents: row.refund_due_cents ?? 0,
      paidCents: row.amount_paid_cents ?? 0,
    }))
  },

  /**
   * Records a refund that has already been paid out. It doesn't move
   * money; the backend checks it never exceeds what was paid, and moves the
   * order to Refunded once nothing is owed.
   */
  recordRefund: async (input: RecordRefundInput): Promise<void> => {
    const { error } = await supabase.rpc('record_refund', {
      p_order_id: input.orderId,
      p_amount_cents: input.amountCents,
      p_reason: input.reason.trim(),
      p_reference: input.reference.trim(),
      p_provider: input.provider,
    })
    if (error) throw toDatabaseError(error)
  },
}

import type { BadgeVariant } from '@/shared/ui/Badge'

import type { InvoiceRow } from '../types'

/**
 * The backend picks the invoice type when it's issued (full tax invoice
 * above R5 000 incl. VAT, abridged at or below, plain when not VAT
 * registered). Matched loosely so the exact stored wording doesn't matter.
 */
export function invoiceTypeLabel(documentType: string | null): string {
  const value = (documentType ?? '').toLowerCase()
  if (value.includes('abridged')) return 'Abridged'
  if (value.includes('tax')) return 'Tax'
  return 'Invoice'
}

/** What's left to credit: the incl. VAT total less credit notes issued. */
export function remainingCents(invoice: Pick<InvoiceRow, 'totalCents' | 'creditedCents'>): number {
  return Math.max(0, invoice.totalCents - invoice.creditedCents)
}

/** One status per invoice, most important first. */
export function invoiceStatus(invoice: InvoiceRow): { label: string; variant: BadgeVariant } {
  if (invoice.status === 'void') return { label: 'Void', variant: 'neutral' }
  if (invoice.fullyCredited) return { label: 'Fully credited', variant: 'refunded' }
  if (invoice.creditedCents > 0) return { label: 'Part credited', variant: 'refunded' }
  if (invoice.status === 'draft') return { label: 'Draft', variant: 'neutral' }
  if (invoice.status === 'paid') return { label: 'Paid', variant: 'success' }
  if (invoice.overdue) return { label: 'Overdue', variant: 'danger' }
  return { label: 'Issued', variant: 'confirmed' }
}

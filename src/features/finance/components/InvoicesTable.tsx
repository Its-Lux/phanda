import { Link } from '@tanstack/react-router'

import { formatDayMonth } from '@/shared/lib/dates'
import { formatCents } from '@/shared/lib/money'
import { Badge } from '@/shared/ui/Badge'

import { invoiceStatus, invoiceTypeLabel, remainingCents } from '../lib/invoiceRules'
import type { InvoiceRow } from '../types'

interface InvoicesTableProps {
  invoices: InvoiceRow[]
  storeSlug: string
}

const head = 'eyebrow px-3 py-3 text-left first:pl-5 last:pr-5'
const cell = 'px-3 py-3 first:pl-5 last:pr-5'

/**
 * Issued invoices with credited and remaining amounts. Issued invoices
 * can't be edited or deleted; reductions go through credit notes.
 */
export function InvoicesTable({ invoices, storeSlug }: InvoicesTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[960px] border-collapse text-sm">
        <caption className="sr-only">Invoices</caption>
        <thead className="border-b border-border">
          <tr>
            <th className={head}>Invoice</th>
            <th className={head}>Type</th>
            <th className={head}>Order</th>
            <th className={head}>Customer</th>
            <th className={head}>Issued</th>
            <th className={`${head} text-right`}>Excl. VAT</th>
            <th className={`${head} text-right`}>VAT</th>
            <th className={`${head} text-right`}>Incl. VAT</th>
            <th className={`${head} text-right`}>Remaining</th>
            <th className={head}>Status</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((invoice) => {
            const status = invoiceStatus(invoice)
            return (
              <tr key={invoice.id} className="border-t border-well first:border-t-0">
                <th scope="row" className={`${cell} money text-left font-semibold`}>
                  {invoice.displayNumber}
                </th>
                <td className={`${cell} text-muted`}>{invoiceTypeLabel(invoice.documentType)}</td>
                <td className={cell}>
                  {invoice.orderNumber !== null ? (
                    <Link
                      to="/manage/$storeSlug/orders/$orderId"
                      params={{ storeSlug, orderId: invoice.orderId }}
                      className="money"
                    >
                      #{invoice.orderNumber}
                    </Link>
                  ) : (
                    '\u2013'
                  )}
                </td>
                <td className={cell}>{invoice.customerName ?? 'Walk-in customer'}</td>
                <td className={`${cell} text-muted`}>
                  {invoice.issuedAt ? formatDayMonth(invoice.issuedAt) : '\u2013'}
                </td>
                <td className={`${cell} money text-right`}>{formatCents(invoice.subtotalCents)}</td>
                <td className={`${cell} money text-right text-muted`}>
                  {formatCents(invoice.taxCents)}
                </td>
                <td className={`${cell} money text-right font-semibold`}>
                  {formatCents(invoice.totalCents)}
                </td>
                <td className={`${cell} money text-right`}>
                  {formatCents(remainingCents(invoice))}
                </td>
                <td className={cell}>
                  <Badge variant={status.variant}>{status.label}</Badge>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

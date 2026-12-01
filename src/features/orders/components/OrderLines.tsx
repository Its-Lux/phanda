import { formatCents } from '@/shared/lib/money'

import { vatLabel } from '../lib/orderRules'
import type { OrderDetail } from '../types'

interface OrderLinesProps {
  order: OrderDetail
  /** compact: the preview pane. full: the order page, with the shipped and unit columns. */
  variant: 'compact' | 'full'
}

/**
 * The order's lines and totals. Money comes straight from the database
 * (line subtotal plus line VAT), so it always matches the invoice.
 */
export function OrderLines({ order, variant }: OrderLinesProps) {
  const full = variant === 'full'
  const head = 'eyebrow px-3 py-2.5 first:pl-4 last:pr-4'
  const cell = 'px-3 py-3 first:pl-4 last:pr-4 align-top'
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <div className="overflow-x-auto">
        <table className={`w-full border-collapse text-sm ${full ? 'min-w-[620px]' : ''}`}>
          <caption className="sr-only">Order lines</caption>
          <thead className="bg-background">
            <tr>
              <th className={`${head} text-left`}>Item</th>
              {full && <th className={`${head} text-right`}>Shipped</th>}
              <th className={`${head} text-right`}>Qty</th>
              {full && <th className={`${head} text-right`}>Unit excl. VAT</th>}
              <th className={`${head} text-right`}>Line incl.</th>
            </tr>
          </thead>
          <tbody>
            {order.lines.map((line) => {
              const isProduct = line.itemType === 'product'
              const isService = line.itemType === 'service'
              const isFee = !isProduct && !isService
              return (
                <tr key={line.id} className="border-t border-well">
                  <th scope="row" className={`${cell} text-left font-medium`}>
                    {line.description}
                    {line.discountCents > 0 && (
                      <span className="money block text-[12.5px] font-normal text-status-success">
                        Discount &minus;{formatCents(line.discountCents)}
                      </span>
                    )}
                  </th>
                  {full && (
                    <td className={`${cell} money text-right text-muted`}>
                      {isProduct ? `${line.shippedUnits} / ${line.quantity}` : '\u2013'}
                    </td>
                  )}
                  <td className={`${cell} money text-right`}>
                    {isFee ? '' : `\u00d7${line.quantity}`}
                  </td>
                  {full && (
                    <td className={`${cell} money text-right text-muted`}>
                      {formatCents(line.unitPriceCents)}
                    </td>
                  )}
                  <td className={`${cell} money text-right font-semibold`}>
                    {formatCents(line.lineSubtotalCents + line.lineTaxCents)}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <dl className="flex flex-col gap-1.5 border-t border-border bg-background px-4 py-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Excl. VAT</dt>
          <dd className="money">{formatCents(order.subtotalCents)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">{vatLabel(order)}</dt>
          <dd className="money">{formatCents(order.taxCents)}</dd>
        </div>
        <div className="flex justify-between text-[15px] font-semibold">
          <dt>Total incl. VAT</dt>
          <dd className="money">{formatCents(order.totalCents)}</dd>
        </div>
      </dl>
    </div>
  )
}

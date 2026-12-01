import { Link } from '@tanstack/react-router'
import { useState } from 'react'

import { formatCents } from '@/shared/lib/money'
import { Button } from '@/shared/ui/Button'

import type { RefundDueRow } from '../types'
import { RecordRefundDialog } from './RecordRefundDialog'

interface RefundsDueTableProps {
  storeId: string
  storeSlug: string
  refunds: RefundDueRow[]
}

const head = 'eyebrow px-3 py-3 text-left first:pl-5 last:pr-5'
const cell = 'px-3 py-3 first:pl-5 last:pr-5'

/** Money owed back to customers, with a button to record each refund once paid. */
export function RefundsDueTable({ storeId, storeSlug, refunds }: RefundsDueTableProps) {
  const [recording, setRecording] = useState<RefundDueRow | null>(null)
  const total = refunds.reduce((sum, refund) => sum + refund.dueCents, 0)

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm">
        <span className="money font-semibold">{formatCents(total)}</span> owed to {refunds.length}{' '}
        {refunds.length === 1 ? 'customer' : 'customers'}
      </p>
      <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] border-collapse text-sm">
            <caption className="sr-only">Refunds due</caption>
            <thead className="border-b border-border">
              <tr>
                <th className={head}>Customer</th>
                <th className={head}>Order</th>
                <th className={`${head} text-right`}>Paid</th>
                <th className={`${head} text-right`}>Owed</th>
                <th className={head}>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {refunds.map((refund) => (
                <tr key={refund.orderId} className="border-t border-well first:border-t-0">
                  <th scope="row" className={`${cell} text-left font-semibold`}>
                    {refund.customerName ?? 'Walk-in customer'}
                  </th>
                  <td className={cell}>
                    <Link
                      to="/manage/$storeSlug/orders/$orderId"
                      params={{ storeSlug, orderId: refund.orderId }}
                      className="money"
                    >
                      #{refund.orderNumber}
                    </Link>
                  </td>
                  <td className={`${cell} money text-right text-muted`}>
                    {formatCents(refund.paidCents)}
                  </td>
                  <td className={`${cell} money text-right font-semibold`}>
                    {formatCents(refund.dueCents)}
                  </td>
                  <td className={`${cell} text-right`}>
                    <Button size="sm" variant="secondary" onClick={() => setRecording(refund)}>
                      Record refund
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {recording && (
        <RecordRefundDialog
          storeId={storeId}
          refund={recording}
          onClose={() => setRecording(null)}
        />
      )}
    </div>
  )
}

import { useQuery } from '@tanstack/react-query'

import { downloadCsv } from '@/shared/lib/csv'
import { formatCents } from '@/shared/lib/money'

import { periodLabel } from '../lib/ranges'
import { salesQuery } from '../queries/reportsQueries'
import type { DateRange, Grouping } from '../types'
import { ReportStates } from './ReportStates'

interface SalesReportProps {
  storeId: string
  range: DateRange
  grouping: Grouping
}

const head = 'eyebrow px-3 py-3 first:pl-5 last:pr-5'
const cell = 'money px-3 py-3 text-right first:pl-5 last:pr-5'
const cents = (value: number) => (value / 100).toFixed(2)

/** Hi-fi 03 (wireframe) 3h: totals, then net sales by day, week or month. */
export function SalesReport({ storeId, range, grouping }: SalesReportProps) {
  const query = useQuery(salesQuery(storeId, range, grouping))
  const rows = query.data ?? []
  const states = (
    <ReportStates
      isPending={query.isPending}
      error={query.error}
      isEmpty={rows.length === 0}
      emptyMessage="No confirmed sales between these dates."
      onRetry={() => void query.refetch()}
      retrying={query.isFetching}
    />
  )
  if (query.isPending || query.error || rows.length === 0) return states

  const total = rows.reduce(
    (sum, row) => ({
      orders: sum.orders + row.orders,
      gross: sum.gross + row.grossCents,
      discount: sum.discount + row.discountCents,
      returns: sum.returns + row.returnsCents,
      net: sum.net + row.netCents,
    }),
    { orders: 0, gross: 0, discount: 0, returns: 0, net: 0 },
  )

  function exportCsv() {
    downloadCsv(`sales-${range.from}-to-${range.to}.csv`, [
      [
        'Period',
        'Orders',
        'Gross excl. VAT (ZAR)',
        'Discounts (ZAR)',
        'Credits (ZAR)',
        'Net excl. VAT (ZAR)',
      ],
      ...rows.map((row) => [
        periodLabel(row.periodStart, grouping),
        row.orders,
        cents(row.grossCents),
        cents(-row.discountCents),
        cents(-row.returnsCents),
        cents(row.netCents),
      ]),
      [
        'Total',
        total.orders,
        cents(total.gross),
        cents(-total.discount),
        cents(-total.returns),
        cents(total.net),
      ],
    ])
  }

  return (
    <div className="flex flex-col gap-5">
      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ['Net sales excl. VAT', formatCents(total.net)],
          ['Orders', String(total.orders)],
          ['Discounts', formatCents(total.discount)],
          ['Credited', formatCents(total.returns)],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-card border border-border bg-surface px-5 py-4 shadow-card"
          >
            <dt className="text-[13px] font-medium text-muted">{label}</dt>
            <dd className="money mt-1 text-[24px] font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={exportCsv}
          className="text-sm font-semibold text-accent hover:text-accent-hover"
        >
          Download CSV
        </button>
      </div>
      <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-sm">
            <caption className="sr-only">Net sales by {grouping}</caption>
            <thead className="border-b border-border">
              <tr>
                <th className={`${head} text-left`}>
                  {grouping === 'day' ? 'Day' : grouping === 'week' ? 'Week' : 'Month'}
                </th>
                <th className={`${head} text-right`}>Orders</th>
                <th className={`${head} text-right`}>Gross excl.</th>
                <th className={`${head} text-right`}>Discounts</th>
                <th className={`${head} text-right`}>Credits</th>
                <th className={`${head} text-right`}>Net excl.</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.periodStart} className="border-t border-well first:border-t-0">
                  <th scope="row" className="px-3 py-3 pl-5 text-left font-medium">
                    {periodLabel(row.periodStart, grouping)}
                  </th>
                  <td className={cell}>{row.orders}</td>
                  <td className={cell}>{formatCents(row.grossCents)}</td>
                  <td className={`${cell} text-muted`}>
                    {row.discountCents ? `\u2212${formatCents(row.discountCents)}` : formatCents(0)}
                  </td>
                  <td className={`${cell} text-muted`}>
                    {row.returnsCents ? `\u2212${formatCents(row.returnsCents)}` : formatCents(0)}
                  </td>
                  <td className={`${cell} font-semibold`}>{formatCents(row.netCents)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t border-border bg-background font-semibold">
              <tr>
                <th scope="row" className="px-3 py-3 pl-5 text-left">
                  Total
                </th>
                <td className={cell}>{total.orders}</td>
                <td className={cell}>{formatCents(total.gross)}</td>
                <td className={cell}>
                  {total.discount ? `\u2212${formatCents(total.discount)}` : formatCents(0)}
                </td>
                <td className={cell}>
                  {total.returns ? `\u2212${formatCents(total.returns)}` : formatCents(0)}
                </td>
                <td className={cell}>{formatCents(total.net)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  )
}

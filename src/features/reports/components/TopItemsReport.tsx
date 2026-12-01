import { useQuery } from '@tanstack/react-query'

import { downloadCsv } from '@/shared/lib/csv'
import { formatCents } from '@/shared/lib/money'

import { topItemsQuery } from '../queries/reportsQueries'
import type { DateRange } from '../types'
import { ReportStates } from './ReportStates'

interface TopItemsReportProps {
  storeId: string
  range: DateRange
}

const head = 'eyebrow px-3 py-3 first:pl-5 last:pr-5'
const cell = 'money px-3 py-3 text-right first:pl-5 last:pr-5'
const cents = (value: number) => (value / 100).toFixed(2)

/** The best sellers in the period, products and services together, after returns. */
export function TopItemsReport({ storeId, range }: TopItemsReportProps) {
  const query = useQuery(topItemsQuery(storeId, range))
  const rows = query.data ?? []
  if (query.isPending || query.error || rows.length === 0) {
    return (
      <ReportStates
        isPending={query.isPending}
        error={query.error}
        isEmpty={rows.length === 0}
        emptyMessage="Nothing was sold between these dates."
        onRetry={() => void query.refetch()}
        retrying={query.isFetching}
      />
    )
  }

  function exportCsv() {
    downloadCsv(`top-items-${range.from}-to-${range.to}.csv`, [
      [
        'Item',
        'Type',
        'Units sold',
        'Units returned',
        'Sales excl. VAT (ZAR)',
        'Net excl. VAT (ZAR)',
      ],
      ...rows.map((row) => [
        row.name,
        row.kind,
        row.unitsSold,
        row.unitsReturned,
        cents(row.revenueExclCents),
        cents(row.netRevenueExclCents),
      ]),
    ])
  }

  return (
    <div className="flex flex-col gap-3">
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
            <caption className="sr-only">Top items</caption>
            <thead className="border-b border-border">
              <tr>
                <th className={`${head} text-left`}>Item</th>
                <th className={`${head} text-left`}>Type</th>
                <th className={`${head} text-right`}>Sold</th>
                <th className={`${head} text-right`}>Returned</th>
                <th className={`${head} text-right`}>Sales excl.</th>
                <th className={`${head} text-right`}>Net excl.</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-t border-well first:border-t-0">
                  <th scope="row" className="px-3 py-3 pl-5 text-left font-medium">
                    {row.name}
                  </th>
                  <td className="px-3 py-3 capitalize text-muted">{row.kind}</td>
                  <td className={cell}>{row.unitsSold}</td>
                  <td className={`${cell} text-muted`}>{row.unitsReturned}</td>
                  <td className={cell}>{formatCents(row.revenueExclCents)}</td>
                  <td className={`${cell} font-semibold`}>
                    {formatCents(row.netRevenueExclCents)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

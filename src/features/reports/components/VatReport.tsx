import { useQuery } from '@tanstack/react-query'

import { downloadCsv } from '@/shared/lib/csv'
import { formatCents } from '@/shared/lib/money'

import { rateLabel } from '../lib/ranges'
import { vatQuery } from '../queries/reportsQueries'
import type { DateRange } from '../types'
import { ReportStates } from './ReportStates'

interface VatReportProps {
  storeId: string
  range: DateRange
}

const head = 'eyebrow px-3 py-3 first:pl-5 last:pr-5'
const cell = 'money px-3 py-3 text-right first:pl-5 last:pr-5'
const cents = (value: number) => (value / 100).toFixed(2)
const minus = (value: number) => (value ? `\u2212${formatCents(value)}` : formatCents(0))

/** Hi-fi 03 (wireframe) 3i: output VAT by rate, on the invoice basis. */
export function VatReport({ storeId, range }: VatReportProps) {
  const query = useQuery(vatQuery(storeId, range))
  const rows = query.data ?? []
  if (query.isPending || query.error || rows.length === 0) {
    return (
      <ReportStates
        isPending={query.isPending}
        error={query.error}
        isEmpty={rows.length === 0}
        emptyMessage="No invoices or credit notes were issued between these dates."
        onRetry={() => void query.refetch()}
        retrying={query.isFetching}
      />
    )
  }

  const sum = (pick: (row: (typeof rows)[number]) => number) =>
    rows.reduce((total, row) => total + pick(row), 0)
  const totals = {
    invoicedExcl: sum((row) => row.invoicedExclCents),
    creditedExcl: sum((row) => row.creditedExclCents),
    netExcl: sum((row) => row.netExclCents),
    invoicedVat: sum((row) => row.invoicedVatCents),
    creditedVat: sum((row) => row.creditedVatCents),
    netVat: sum((row) => row.netVatCents),
  }

  function exportCsv() {
    downloadCsv(`vat-${range.from}-to-${range.to}.csv`, [
      [
        'Rate',
        'Invoices excl. VAT (ZAR)',
        'Credit notes excl. VAT (ZAR)',
        'Net supplies excl. VAT (ZAR)',
        'Output VAT (ZAR)',
      ],
      ...rows.map((row) => [
        rateLabel(row.rateBps),
        cents(row.invoicedExclCents),
        cents(-row.creditedExclCents),
        cents(row.netExclCents),
        cents(row.netVatCents),
      ]),
      [
        'Total',
        cents(totals.invoicedExcl),
        cents(-totals.creditedExcl),
        cents(totals.netExcl),
        cents(totals.netVat),
      ],
    ])
  }

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm text-muted">
        Invoices count in the period they were issued. Credit notes count in the period they were
        issued, even if the invoice they reduce is from an earlier period. Only output VAT is shown;
        purchases aren&apos;t recorded here.
      </p>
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
            <caption className="sr-only">VAT by rate</caption>
            <thead className="border-b border-border">
              <tr>
                <th className={`${head} text-left`}>Rate</th>
                <th className={`${head} text-right`}>Invoices excl.</th>
                <th className={`${head} text-right`}>Credit notes excl.</th>
                <th className={`${head} text-right`}>Net supplies excl.</th>
                <th className={`${head} text-right`}>Output VAT</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.rateBps} className="border-t border-well first:border-t-0">
                  <th scope="row" className="px-3 py-3 pl-5 text-left font-medium">
                    {rateLabel(row.rateBps)}
                  </th>
                  <td className={cell}>{formatCents(row.invoicedExclCents)}</td>
                  <td className={`${cell} text-muted`}>{minus(row.creditedExclCents)}</td>
                  <td className={cell}>{formatCents(row.netExclCents)}</td>
                  <td className={`${cell} font-semibold`}>{formatCents(row.netVatCents)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t border-border bg-background font-semibold">
              <tr>
                <th scope="row" className="px-3 py-3 pl-5 text-left">
                  Total
                </th>
                <td className={cell}>{formatCents(totals.invoicedExcl)}</td>
                <td className={cell}>{minus(totals.creditedExcl)}</td>
                <td className={cell}>{formatCents(totals.netExcl)}</td>
                <td className={cell}>{formatCents(totals.netVat)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
      <dl className="flex max-w-md flex-col gap-1.5 rounded-card border border-border bg-surface p-5 text-sm shadow-card">
        <div className="flex justify-between">
          <dt className="text-muted">Output VAT on invoices issued</dt>
          <dd className="money">{formatCents(totals.invoicedVat)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Less: on credit notes issued</dt>
          <dd className="money">{minus(totals.creditedVat)}</dd>
        </div>
        <div className="flex justify-between border-t border-border pt-1.5 font-semibold">
          <dt>Net output VAT</dt>
          <dd className="money">{formatCents(totals.netVat)}</dd>
        </div>
      </dl>
    </div>
  )
}

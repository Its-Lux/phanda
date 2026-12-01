import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import { formatCents } from '@/shared/lib/money'
import { SkeletonLoader } from '@/shared/ui/SkeletonLoader'

import {
  type TrendGrouping,
  fillSeries,
  periodStarts,
  shortDate,
  shortMonth,
  trendRanges,
} from '../lib/period'
import { salesSeriesQuery } from '../queries/dashboardQueries'
import { TrendChart } from './TrendChart'

interface TrendCardProps {
  storeId: string
  today: string
}

const GROUPINGS: { id: TrendGrouping; label: string }[] = [
  { id: 'day', label: 'Day' },
  { id: 'week', label: 'Week' },
  { id: 'month', label: 'Month' },
]

/** Sales trend with Day, Week and Month, compared with the period before. */
export function TrendCard({ storeId, today }: TrendCardProps) {
  const [grouping, setGrouping] = useState<TrendGrouping>('day')
  const ranges = trendRanges(today, grouping)
  const current = useQuery(salesSeriesQuery(storeId, ranges.current, grouping))
  const previous = useQuery(salesSeriesQuery(storeId, ranges.previous, grouping))

  // The report skips periods with no sales, so fill them in as 0 before drawing
  const currentStarts = periodStarts(ranges.current, grouping)
  const currentValues = fillSeries(current.data ?? [], currentStarts)
  const previousValues = fillSeries(previous.data ?? [], periodStarts(ranges.previous, grouping))
  const labels = currentStarts.map((start) =>
    grouping === 'month' ? shortMonth(start) : shortDate(start),
  )
  const hasSales = currentValues.some((value) => value > 0)
  const total = currentValues.reduce((sum, value) => sum + value, 0)
  const previousTotal = previousValues.reduce((sum, value) => sum + value, 0)

  return (
    <section
      aria-labelledby="trend-title"
      className="flex flex-col gap-3 rounded-card border border-border bg-surface p-5 shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="trend-title" className="text-[15px] font-semibold">
          Sales trend
        </h2>
        <div
          role="group"
          aria-label="Group sales by"
          className="inline-flex rounded-control border border-border bg-background p-0.5"
        >
          {GROUPINGS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={grouping === option.id}
              onClick={() => setGrouping(option.id)}
              className={`h-8 rounded-[8px] px-3 text-[13px] font-semibold ${
                grouping === option.id
                  ? 'bg-surface text-foreground shadow-nav-active'
                  : 'text-muted'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      {current.isPending || previous.isPending ? (
        <SkeletonLoader heights={[200]} label="Loading sales trend" />
      ) : current.error || previous.error ? (
        <p role="alert" className="text-sm text-status-danger">
          Couldn&apos;t load the sales trend. {(current.error ?? previous.error)?.message}
        </p>
      ) : !hasSales ? (
        <p className="py-8 text-center text-sm text-muted">No sales in this period yet.</p>
      ) : (
        <TrendChart
          current={currentValues}
          previous={previousValues}
          labels={labels}
          summary={`Sales excl. VAT this period ${formatCents(total)}, previous period ${formatCents(previousTotal)}.`}
        />
      )}
    </section>
  )
}

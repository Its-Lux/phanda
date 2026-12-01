import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'

import { isoDateInZone } from '@/shared/lib/dates'
import { EmptyState } from '@/shared/ui/feedback'

import { RangePicker } from '../components/RangePicker'
import { ReportTabs } from '../components/ReportTabs'
import { SalesReport } from '../components/SalesReport'
import { TopItemsReport } from '../components/TopItemsReport'
import { VatReport } from '../components/VatReport'
import { defaultGrouping, formatRangeLabel, presetRange } from '../lib/ranges'
import { vatRegisteredQuery } from '../queries/reportsQueries'
import type { DateRange } from '../types'

const route = getRouteApi('/_authed/manage/$storeSlug/reports')

/** Hi-fi 03 (wireframe) 3h and 3i: Reports. Owners and admins only. */
export function ReportsPage() {
  const { store } = route.useRouteContext()
  const search = route.useSearch()
  const tab = search.tab ?? 'sales'
  const today = isoDateInZone(new Date(), store.timezone)
  const preset = search.range ?? 'this-month'
  const range: DateRange =
    preset === 'custom' && search.from && search.to
      ? { from: search.from, to: search.to }
      : presetRange(preset === 'custom' ? 'this-month' : preset, today)
  const grouping = search.group ?? defaultGrouping(range)
  const vatRegistered = useQuery(vatRegisteredQuery(store.id))
  const showVat = vatRegistered.data ?? false

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-6 sm:px-8 sm:py-8">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-[30px] leading-tight sm:text-[36px]">Reports</h1>
        <p className="text-sm font-semibold">{formatRangeLabel(range)}</p>
      </header>
      <ReportTabs storeSlug={store.slug} search={search} current={tab} showVat={showVat} />
      <RangePicker
        key={`${preset}-${range.from}-${range.to}`}
        storeSlug={store.slug}
        search={search}
        range={range}
        grouping={grouping}
        showGrouping={tab === 'sales'}
        timeZone={store.timezone}
      />

      {tab === 'sales' && <SalesReport storeId={store.id} range={range} grouping={grouping} />}
      {tab === 'items' && <TopItemsReport storeId={store.id} range={range} />}
      {tab === 'vat' &&
        (vatRegistered.isPending ? null : showVat ? (
          <VatReport storeId={store.id} range={range} />
        ) : (
          <EmptyState
            title="No VAT report"
            message="This store isn't VAT-registered, so it charges no VAT and has no VAT report."
          />
        ))}
    </div>
  )
}

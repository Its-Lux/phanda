import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'

import { SkeletonLoader } from '@/shared/ui/SkeletonLoader'
import { EmptyState, ErrorState } from '@/shared/ui/feedback'

import { PAGE_SIZE } from '../api/financeApi'
import { FinancePagination } from '../components/FinancePagination'
import { FinanceTabs } from '../components/FinanceTabs'
import { InvoiceFilters } from '../components/InvoiceFilters'
import { InvoicesTable } from '../components/InvoicesTable'
import { RefundsDueTable } from '../components/RefundsDueTable'
import { recentMonths } from '../lib/months'
import { invoicesQuery, refundsDueQuery } from '../queries/financeQueries'

const route = getRouteApi('/_authed/manage/$storeSlug/finance')

/** Today's date in the store's timezone, as "2026-10-27". */
function todayIn(timeZone: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

/** Hi-fi 03 (wireframe): Finance, with Invoices and Refunds due. Owners and admins only. */
export function FinancePage() {
  const { store } = route.useRouteContext()
  const search = route.useSearch()
  const tab = search.tab ?? 'invoices'
  const page = search.page ?? 1

  const invoices = useQuery({
    ...invoicesQuery({
      storeId: store.id,
      timeZone: store.timezone,
      query: search.q ?? '',
      status: search.status ?? 'all',
      month: search.month,
      page,
    }),
    enabled: tab === 'invoices',
  })
  const refunds = useQuery(refundsDueQuery(store.id))
  const filtered = Boolean(search.q || search.status || search.month)

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-6 sm:px-8 sm:py-8">
      <h1 className="font-display text-[30px] leading-tight sm:text-[36px]">Finance</h1>
      <FinanceTabs storeSlug={store.slug} current={tab} refundsCount={refunds.data?.length} />

      {tab === 'invoices' && (
        <>
          <InvoiceFilters
            key={search.q ?? ''}
            storeSlug={store.slug}
            search={search}
            months={recentMonths(todayIn(store.timezone))}
          />
          {invoices.isPending ? (
            <SkeletonLoader heights={[44, 52, 52, 52, 52]} label="Loading invoices" />
          ) : invoices.error ? (
            <ErrorState
              title="Couldn't load invoices"
              message={invoices.error.message}
              onRetry={() => void invoices.refetch()}
              retrying={invoices.isFetching}
            />
          ) : invoices.data.rows.length === 0 ? (
            <EmptyState
              title={filtered ? 'No invoices match' : 'No invoices yet'}
              message={
                filtered
                  ? 'Try a different search, status or month.'
                  : 'Invoices appear here once they are issued for an order.'
              }
            />
          ) : (
            <>
              <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
                <InvoicesTable invoices={invoices.data.rows} storeSlug={store.slug} />
              </div>
              <FinancePagination
                storeSlug={store.slug}
                search={search}
                page={page}
                pageSize={PAGE_SIZE}
                total={invoices.data.total}
              />
            </>
          )}
        </>
      )}

      {tab === 'refunds' &&
        (refunds.isPending ? (
          <SkeletonLoader heights={[44, 52, 52]} label="Loading refunds due" />
        ) : refunds.error ? (
          <ErrorState
            title="Couldn't load refunds due"
            message={refunds.error.message}
            onRetry={() => void refunds.refetch()}
            retrying={refunds.isFetching}
          />
        ) : refunds.data.length === 0 ? (
          <EmptyState
            title="No refunds owed"
            message="Refunds owed to customers appear here after a return or cancellation."
          />
        ) : (
          <RefundsDueTable storeId={store.id} storeSlug={store.slug} refunds={refunds.data} />
        ))}

      {(tab === 'credit-notes' || tab === 'returns') && (
        <EmptyState title="Coming soon" message="This section is being built next." />
      )}
    </div>
  )
}

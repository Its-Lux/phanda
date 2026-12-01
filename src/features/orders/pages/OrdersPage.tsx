import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'

import { hasRole } from '@/shared/lib/roles'
import { SkeletonLoader } from '@/shared/ui/SkeletonLoader'
import { EmptyState, ErrorState } from '@/shared/ui/feedback'

import { PAGE_SIZE } from '../api/ordersApi'
import { OrderPreview } from '../components/OrderPreview'
import { OrderList, OrdersTable } from '../components/OrderRows'
import { OrdersFilters } from '../components/OrdersFilters'
import { Pagination } from '../components/Pagination'
import { orderCountsQuery, ordersListQuery } from '../queries/ordersQueries'

const route = getRouteApi('/_authed/manage/$storeSlug/orders')

/**
 * Hi-fi 01, Orders. From 1100 px: a list beside a preview pane. Narrower:
 * a table whose rows open the full order page (the phone layout too).
 */
export function OrdersPage() {
  const { store, role } = route.useRouteContext()
  const search = route.useSearch()
  const canEdit = hasRole(role, 'member')
  const page = search.page ?? 1

  const list = useQuery(
    ordersListQuery({
      storeId: store.id,
      status: search.status ?? 'all',
      query: search.q ?? '',
      page,
    }),
  )
  const counts = useQuery(orderCountsQuery(store.id))
  const rows = list.data?.rows ?? []
  const selectedId = rows.find((row) => row.id === search.selected)?.id ?? rows[0]?.id
  const filtered = Boolean(search.q || search.status)

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-6 sm:px-8 sm:py-8">
      <h1 className="font-display text-[30px] leading-tight sm:text-[36px]">Orders</h1>
      <OrdersFilters
        key={search.q ?? ''}
        storeSlug={store.slug}
        search={search}
        counts={counts.data ?? {}}
      />

      {list.isPending ? (
        <SkeletonLoader heights={[60, 60, 60, 60, 60]} label="Loading orders" />
      ) : list.error ? (
        <ErrorState
          title="Couldn't load orders"
          message={list.error.message}
          onRetry={() => void list.refetch()}
          retrying={list.isFetching}
        />
      ) : rows.length === 0 ? (
        <EmptyState
          title={filtered ? 'No orders match' : 'No orders yet'}
          message={
            filtered
              ? 'Try a different search or status.'
              : 'Orders placed on your storefront will appear here.'
          }
        />
      ) : (
        <div className="grid gap-5 min-[1100px]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] min-[1100px]:items-start">
          <div className="flex flex-col gap-3">
            <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
              <div className="hidden min-[1100px]:block">
                <OrderList
                  orders={rows}
                  storeSlug={store.slug}
                  search={search}
                  selectedId={selectedId}
                />
              </div>
              <div className="min-[1100px]:hidden">
                <OrdersTable
                  orders={rows}
                  storeSlug={store.slug}
                  search={search}
                  selectedId={selectedId}
                />
              </div>
            </div>
            <Pagination
              storeSlug={store.slug}
              search={search}
              page={page}
              pageSize={PAGE_SIZE}
              total={list.data.total}
            />
          </div>
          {selectedId && (
            <div className="hidden rounded-card border border-border bg-surface p-5 shadow-card min-[1100px]:sticky min-[1100px]:top-[84px] min-[1100px]:block">
              <OrderPreview
                storeId={store.id}
                storeSlug={store.slug}
                orderId={selectedId}
                canEdit={canEdit}
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

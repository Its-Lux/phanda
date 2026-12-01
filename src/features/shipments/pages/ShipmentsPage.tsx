import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { useMemo } from 'react'

import { hasRole } from '@/shared/lib/roles'
import { SkeletonLoader } from '@/shared/ui/SkeletonLoader'
import { EmptyState, ErrorState } from '@/shared/ui/feedback'

import { OrdersToShipList } from '../components/OrdersToShipList'
import { PackPanel } from '../components/PackPanel'
import { ShipmentsTable } from '../components/ShipmentsTable'
import { ShipmentsTabs } from '../components/ShipmentsTabs'
import { ordersToShipQuery, shipmentsListQuery } from '../queries/shipmentQueries'
import type { ShipmentStatus, ShipmentsTab } from '../types'

const route = getRouteApi('/_authed/manage/$storeSlug/shipments')

const STATUS_FOR_TAB: Record<Exclude<ShipmentsTab, 'to-ship'>, ShipmentStatus> = {
  'in-transit': 'shipped',
  delivered: 'delivered',
  drafts: 'preparing',
}

const EMPTY: Record<ShipmentsTab, { title: string; message: string }> = {
  'to-ship': {
    title: 'Nothing to ship',
    message: 'Confirmed orders with items left to send appear here.',
  },
  'in-transit': {
    title: 'Nothing in transit',
    message: 'Shipments you mark as shipped appear here.',
  },
  delivered: { title: 'No deliveries yet', message: 'Delivered shipments appear here.' },
  drafts: { title: 'No drafts', message: 'Shipments saved as drafts appear here until they ship.' },
}

/** Hi-fi 02, screen B: the packing queue with an inline pack panel. */
export function ShipmentsPage() {
  const { store, role } = route.useRouteContext()
  const search = route.useSearch()
  const navigate = route.useNavigate()
  const canEdit = hasRole(role, 'member')
  const tab: ShipmentsTab = search.tab ?? 'to-ship'

  const orders = useQuery(ordersToShipQuery(store.id))
  const shipments = useQuery(shipmentsListQuery(store.id))

  const shippable = useMemo(
    () => (orders.data ?? []).filter((order) => order.fulfilmentType !== 'pickup'),
    [orders.data],
  )
  const selected = shippable.find((order) => order.id === search.order) ?? shippable[0]

  const counts = {
    'to-ship': shippable.length,
    'in-transit': shipments.data?.filter((s) => s.status === 'shipped').length,
    drafts: shipments.data?.filter((s) => s.status === 'preparing').length,
  }

  function openNext() {
    const next = shippable.find((order) => order.id !== selected?.id)
    void navigate({ search: next ? { order: next.id } : {}, replace: true })
  }

  const active = tab === 'to-ship' ? orders : shipments
  const tabRows =
    tab === 'to-ship'
      ? (orders.data ?? [])
      : (shipments.data ?? []).filter((s) => s.status === STATUS_FOR_TAB[tab])

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-6 sm:px-8 sm:py-8">
      <h1 className="font-display text-[30px] leading-tight sm:text-[36px]">Shipments</h1>
      <ShipmentsTabs storeSlug={store.slug} current={tab} counts={counts} />

      {active.isPending ? (
        <SkeletonLoader heights={[44, 60, 60, 60]} label="Loading shipments" />
      ) : active.error ? (
        <ErrorState
          title="Couldn't load shipments"
          message={active.error.message}
          onRetry={() => void active.refetch()}
          retrying={active.isFetching}
        />
      ) : tabRows.length === 0 ? (
        <EmptyState title={EMPTY[tab].title} message={EMPTY[tab].message} />
      ) : tab === 'to-ship' ? (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_440px] lg:items-start">
          <OrdersToShipList
            orders={orders.data ?? []}
            selectedId={selected?.id}
            storeSlug={store.slug}
          />
          {selected && (
            <div className="lg:sticky lg:top-[84px]">
              <PackPanel
                // A fresh form per order
                key={selected.id}
                storeId={store.id}
                order={selected}
                canEdit={canEdit}
                onDone={openNext}
              />
            </div>
          )}
        </div>
      ) : (
        <ShipmentsTable
          storeId={store.id}
          tab={tab}
          shipments={(shipments.data ?? []).filter((s) => s.status === STATUS_FOR_TAB[tab])}
          canEdit={canEdit}
        />
      )}
    </div>
  )
}

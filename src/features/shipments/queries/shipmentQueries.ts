import { queryOptions } from '@tanstack/react-query'

import { shipmentsApi } from '../api/shipmentsApi'

/** Every key starts with the store id, so one store's data never shows in another. */
export const shipmentKeys = {
  all: (storeId: string) => ['shipments', storeId] as const,
  toShip: (storeId: string) => [...shipmentKeys.all(storeId), 'to-ship'] as const,
  list: (storeId: string) => [...shipmentKeys.all(storeId), 'list'] as const,
  pack: (storeId: string, orderId: string) =>
    [...shipmentKeys.all(storeId), 'pack', orderId] as const,
}

export const ordersToShipQuery = (storeId: string) =>
  queryOptions({
    queryKey: shipmentKeys.toShip(storeId),
    queryFn: () => shipmentsApi.listOrdersToShip(storeId),
  })

export const shipmentsListQuery = (storeId: string) =>
  queryOptions({
    queryKey: shipmentKeys.list(storeId),
    queryFn: () => shipmentsApi.listShipments(storeId),
  })

export const packLinesQuery = (storeId: string, orderId: string) =>
  queryOptions({
    queryKey: shipmentKeys.pack(storeId, orderId),
    queryFn: () => shipmentsApi.getPackLines(storeId, orderId),
  })

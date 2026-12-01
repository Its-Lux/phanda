import { keepPreviousData, queryOptions } from '@tanstack/react-query'

import { type ListOrdersInput, ordersApi } from '../api/ordersApi'

/** Every key starts with the store id, so one store's data never shows in another. */
export const orderKeys = {
  all: (storeId: string) => ['orders', storeId] as const,
  list: (input: ListOrdersInput) =>
    [...orderKeys.all(input.storeId), 'list', input.status, input.query, input.page] as const,
  counts: (storeId: string) => [...orderKeys.all(storeId), 'counts'] as const,
  detail: (storeId: string, orderId: string) =>
    [...orderKeys.all(storeId), 'detail', orderId] as const,
}

export const ordersListQuery = (input: ListOrdersInput) =>
  queryOptions({
    queryKey: orderKeys.list(input),
    queryFn: () => ordersApi.list(input),
    // Keep the current page on screen while the next one loads
    placeholderData: keepPreviousData,
  })

export const orderCountsQuery = (storeId: string) =>
  queryOptions({
    queryKey: orderKeys.counts(storeId),
    queryFn: () => ordersApi.statusCounts(storeId),
  })

export const orderDetailQuery = (storeId: string, orderId: string) =>
  queryOptions({
    queryKey: orderKeys.detail(storeId, orderId),
    queryFn: () => ordersApi.get(storeId, orderId),
  })

import { keepPreviousData, queryOptions } from '@tanstack/react-query'

import { reportsApi } from '../api/reportsApi'
import type { DateRange, Grouping } from '../types'

/** Every key starts with the store id, so one store's data never shows in another. */
export const reportKeys = {
  all: (storeId: string) => ['reports', storeId] as const,
}

export const salesQuery = (storeId: string, range: DateRange, grouping: Grouping) =>
  queryOptions({
    queryKey: [...reportKeys.all(storeId), 'sales', range.from, range.to, grouping] as const,
    queryFn: () => reportsApi.sales(storeId, range, grouping),
    placeholderData: keepPreviousData,
  })

export const vatQuery = (storeId: string, range: DateRange) =>
  queryOptions({
    queryKey: [...reportKeys.all(storeId), 'vat', range.from, range.to] as const,
    queryFn: () => reportsApi.vat(storeId, range),
    placeholderData: keepPreviousData,
  })

export const topItemsQuery = (storeId: string, range: DateRange) =>
  queryOptions({
    queryKey: [...reportKeys.all(storeId), 'items', range.from, range.to] as const,
    queryFn: () => reportsApi.topItems(storeId, range),
    placeholderData: keepPreviousData,
  })

export const vatRegisteredQuery = (storeId: string) =>
  queryOptions({
    queryKey: [...reportKeys.all(storeId), 'vat-registered'] as const,
    queryFn: () => reportsApi.vatRegistered(storeId),
    staleTime: 10 * 60 * 1000,
  })

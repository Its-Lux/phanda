import { keepPreviousData, queryOptions } from '@tanstack/react-query'

import { dashboardApi } from '../api/dashboardApi'
import { type DateRange, type TrendGrouping, dateInZone } from '../lib/period'

/** Every key starts with the store id, so one store's data never shows in another. */
export const dashboardKeys = {
  all: (storeId: string) => ['dashboard', storeId] as const,
}

export const kpisQuery = (storeId: string, range: DateRange) =>
  queryOptions({
    queryKey: [...dashboardKeys.all(storeId), 'kpis', range.from, range.to] as const,
    queryFn: () => dashboardApi.kpis(storeId, range),
  })

export const salesSeriesQuery = (storeId: string, range: DateRange, grouping: TrendGrouping) =>
  queryOptions({
    queryKey: [...dashboardKeys.all(storeId), 'sales', grouping, range.from, range.to] as const,
    queryFn: () => dashboardApi.salesSeries(storeId, range, grouping),
    placeholderData: keepPreviousData,
  })

export const topItemsQuery = (storeId: string, range: DateRange) =>
  queryOptions({
    queryKey: [...dashboardKeys.all(storeId), 'top-items', range.from, range.to] as const,
    queryFn: () => dashboardApi.topItems(storeId, range),
  })

export const todoQuery = (storeId: string, includeRefunds: boolean) =>
  queryOptions({
    queryKey: [...dashboardKeys.all(storeId), 'todo', includeRefunds] as const,
    queryFn: () => dashboardApi.todo(storeId, includeRefunds, new Date()),
  })

export const bookingsQuery = (storeId: string, timeZone: string) =>
  queryOptions({
    queryKey: [...dashboardKeys.all(storeId), 'bookings'] as const,
    queryFn: () => {
      const now = new Date()
      const today = dateInZone(now, timeZone)
      return dashboardApi.bookings(
        storeId,
        now,
        (iso) => dateInZone(new Date(iso), timeZone) === today,
      )
    },
  })

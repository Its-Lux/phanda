import { keepPreviousData, queryOptions } from '@tanstack/react-query'

import { type ListInvoicesInput, financeApi } from '../api/financeApi'

/** Every key starts with the store id, so one store's data never shows in another. */
export const financeKeys = {
  all: (storeId: string) => ['finance', storeId] as const,
}

export const invoicesQuery = (input: ListInvoicesInput) =>
  queryOptions({
    queryKey: [
      ...financeKeys.all(input.storeId),
      'invoices',
      input.query,
      input.status,
      input.month ?? '',
      input.page,
    ] as const,
    queryFn: () => financeApi.listInvoices(input),
    placeholderData: keepPreviousData,
  })

export const refundsDueQuery = (storeId: string) =>
  queryOptions({
    queryKey: [...financeKeys.all(storeId), 'refunds-due'] as const,
    queryFn: () => financeApi.listRefundsDue(storeId),
  })

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { ordersApi } from '../api/ordersApi'
import { orderKeys } from '../queries/ordersQueries'

/**
 * Confirm, mark fulfilled and cancel. Afterwards every order query for the
 * store refreshes, and so do shipments (a cancelled order leaves the packing queue).
 */
export function useOrderActions(storeId: string, orderId: string) {
  const queryClient = useQueryClient()
  const refresh = async () => {
    await queryClient.invalidateQueries({ queryKey: orderKeys.all(storeId) })
    await queryClient.invalidateQueries({ queryKey: ['shipments', storeId] })
  }
  return {
    confirm: useMutation({
      mutationFn: () => ordersApi.setStatus(storeId, orderId, 'confirmed'),
      onSettled: refresh,
    }),
    markFulfilled: useMutation({
      mutationFn: () => ordersApi.setStatus(storeId, orderId, 'fulfilled'),
      onSettled: refresh,
    }),
    cancel: useMutation({
      mutationFn: (reason: string) => ordersApi.cancel(orderId, reason),
      onSettled: refresh,
    }),
  }
}

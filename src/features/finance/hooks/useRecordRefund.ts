import { useMutation, useQueryClient } from '@tanstack/react-query'

import { type RecordRefundInput, financeApi } from '../api/financeApi'
import { financeKeys } from '../queries/financeQueries'

/** Records a refund, then refreshes finance, orders and the dashboard's to-do list. */
export function useRecordRefund(storeId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: RecordRefundInput) => financeApi.recordRefund(input),
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: financeKeys.all(storeId) })
      await queryClient.invalidateQueries({ queryKey: ['orders', storeId] })
      await queryClient.invalidateQueries({ queryKey: ['dashboard', storeId] })
    },
  })
}

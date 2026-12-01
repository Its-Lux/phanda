import { useMutation, useQueryClient } from '@tanstack/react-query'

import { type CreateShipmentInput, shipmentsApi } from '../api/shipmentsApi'
import { shipmentKeys } from '../queries/shipmentQueries'

/** Creating, shipping, delivering and cancelling, each refreshing the lists after. */
export function useShipmentMutations(storeId: string) {
  const queryClient = useQueryClient()
  const refresh = () => queryClient.invalidateQueries({ queryKey: shipmentKeys.all(storeId) })

  return {
    create: useMutation({
      mutationFn: (input: CreateShipmentInput) => shipmentsApi.create(input),
      onSettled: refresh,
    }),
    markShipped: useMutation({ mutationFn: shipmentsApi.markShipped, onSettled: refresh }),
    markDelivered: useMutation({ mutationFn: shipmentsApi.markDelivered, onSettled: refresh }),
    cancel: useMutation({ mutationFn: shipmentsApi.cancel, onSettled: refresh }),
  }
}

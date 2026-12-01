import { useMutation, useQueryClient } from '@tanstack/react-query'

import { type SaveProductInput, productEditorApi } from '../api/productEditorApi'
import { catalogueKeys } from '../queries/catalogueQueries'

/** Saves a product, then refreshes every catalogue query for the store. */
export function useSaveProduct() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: SaveProductInput) => productEditorApi.saveProduct(input),
    // Also after a failure: a partial save may have changed some rows
    onSettled: (_id, _error, input) =>
      queryClient.invalidateQueries({ queryKey: catalogueKeys.all(input.storeId) }),
  })
}

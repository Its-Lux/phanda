import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

import { type ProductImage, productImagesApi } from '../api/productImagesApi'
import { sortFiles } from '../lib/imageRules'
import { catalogueKeys, productImagesQuery } from '../queries/catalogueQueries'

export interface UploadInProgress {
  key: string
  name: string
}

/**
 * Everything the images section does. Changes save straight away (they
 * don't wait for the save bar), because each one is a file in storage.
 */
export function useProductImages(storeId: string, productId: string) {
  const queryClient = useQueryClient()
  const query = productImagesQuery(storeId, productId)
  const images = useQuery(query)
  const [uploading, setUploading] = useState<UploadInProgress[]>([])
  const [problems, setProblems] = useState<string[]>([])

  const refresh = () => queryClient.invalidateQueries({ queryKey: catalogueKeys.all(storeId) })

  /** Checks every file, then uploads the good ones one at a time, in order. */
  async function addFiles(files: File[]) {
    const current = images.data ?? []
    const { accepted, rejected } = sortFiles(files, current.length)
    const failures = [...rejected]
    const queue = accepted.map((file) => ({ key: crypto.randomUUID(), name: file.name, file }))
    setUploading((list) => [...list, ...queue.map(({ key, name }) => ({ key, name }))])

    let next = current.reduce((max, image) => Math.max(max, image.sort_order + 1), 0)
    let hasCover = current.length > 0
    for (const item of queue) {
      try {
        await productImagesApi.upload({
          storeId,
          productId,
          file: item.file,
          sortOrder: next,
          isCover: !hasCover,
        })
        next += 1
        hasCover = true
        await refresh()
      } catch (error) {
        failures.push(
          `${item.name} wasn't uploaded. ${error instanceof Error ? error.message : ''}`.trim(),
        )
      } finally {
        setUploading((list) => list.filter((entry) => entry.key !== item.key))
      }
    }
    setProblems(failures)
  }

  const reorder = useMutation({
    mutationFn: (ordered: ProductImage[]) =>
      productImagesApi.saveOrder(
        storeId,
        ordered.map((image) => image.id),
      ),
    // Show the new order immediately; put the old one back if saving fails
    onMutate: async (ordered) => {
      await queryClient.cancelQueries({ queryKey: query.queryKey })
      const previous = queryClient.getQueryData(query.queryKey)
      queryClient.setQueryData(query.queryKey, ordered)
      return { previous }
    },
    onError: (_error, _ordered, context) => {
      if (context?.previous) queryClient.setQueryData(query.queryKey, context.previous)
    },
    onSettled: refresh,
  })

  const remove = useMutation({
    mutationFn: async (image: ProductImage) => {
      await productImagesApi.remove(storeId, image)
      // Close the gap and make sure the first remaining image is the cover
      const remaining = (images.data ?? []).filter((item) => item.id !== image.id)
      if (remaining.length > 0) {
        await productImagesApi.saveOrder(
          storeId,
          remaining.map((item) => item.id),
        )
      }
    },
    onSettled: refresh,
  })

  const saveAltText = useMutation({
    mutationFn: ({ id, altText }: { id: string; altText: string }) =>
      productImagesApi.saveAltText(storeId, id, altText),
    onSettled: refresh,
  })

  return {
    images,
    uploading,
    problems,
    dismissProblems: () => setProblems([]),
    addFiles,
    reorder,
    remove,
    saveAltText,
  }
}

import { queryOptions } from '@tanstack/react-query'

import { catalogueApi } from '../api/catalogueApi'
import { productEditorApi } from '../api/productEditorApi'
import { productImagesApi } from '../api/productImagesApi'

/** Every key starts with the store id, so one store's data never shows in another. */
export const catalogueKeys = {
  all: (storeId: string) => ['catalogue', storeId] as const,
  products: (storeId: string) => [...catalogueKeys.all(storeId), 'products'] as const,
  categories: (storeId: string) => [...catalogueKeys.all(storeId), 'categories'] as const,
  serviceCount: (storeId: string) => [...catalogueKeys.all(storeId), 'service-count'] as const,
}

export const productsQuery = (storeId: string) =>
  queryOptions({
    queryKey: catalogueKeys.products(storeId),
    queryFn: () => catalogueApi.listProducts(storeId),
  })

export const categoriesQuery = (storeId: string) =>
  queryOptions({
    queryKey: catalogueKeys.categories(storeId),
    queryFn: () => catalogueApi.listCategories(storeId),
    staleTime: 5 * 60 * 1000,
  })

export const serviceCountQuery = (storeId: string) =>
  queryOptions({
    queryKey: catalogueKeys.serviceCount(storeId),
    queryFn: () => catalogueApi.countServices(storeId),
  })

export const productQuery = (storeId: string, productId: string) =>
  queryOptions({
    queryKey: [...catalogueKeys.all(storeId), 'product', productId] as const,
    queryFn: () => productEditorApi.getProduct(storeId, productId),
  })

export const productImagesQuery = (storeId: string, productId: string) =>
  queryOptions({
    queryKey: [...catalogueKeys.all(storeId), 'product', productId, 'images'] as const,
    queryFn: () => productImagesApi.list(storeId, productId),
  })

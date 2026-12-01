import { useQuery } from '@tanstack/react-query'
import { Link, getRouteApi } from '@tanstack/react-router'
import { useCallback, useMemo } from 'react'

import { hasRole } from '@/shared/lib/roles'
import { Button } from '@/shared/ui/Button'
import { SkeletonLoader } from '@/shared/ui/SkeletonLoader'
import { EmptyState, ErrorState } from '@/shared/ui/feedback'

import { CatalogueFilters } from '../components/CatalogueFilters'
import { CatalogueTabs } from '../components/CatalogueTabs'
import { ProductTable } from '../components/ProductTable'
import { filterProducts, hasActiveFilters } from '../lib/filterProducts'
import { categoriesQuery, productsQuery, serviceCountQuery } from '../queries/catalogueQueries'
import type { CatalogueSearch } from '../types'

const route = getRouteApi('/_authed/manage/$storeSlug/catalogue')

/** Hi-fi 02, screen D: the product list with expandable variants. */
export function CataloguePage() {
  const { store, role } = route.useRouteContext()
  const canEdit = hasRole(role, 'member')
  const search = route.useSearch()
  const navigate = route.useNavigate()

  const products = useQuery(productsQuery(store.id))
  const categories = useQuery(categoriesQuery(store.id))
  const serviceCount = useQuery(serviceCountQuery(store.id))

  const setSearch = useCallback(
    (next: CatalogueSearch) => void navigate({ search: next, replace: true }),
    [navigate],
  )

  const visible = useMemo(
    () => (products.data ? filterProducts(products.data, search) : []),
    [products.data, search],
  )

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-6 sm:px-8 sm:py-8">
      <header className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <h1 className="font-display text-[30px] leading-tight sm:text-[36px]">Catalogue</h1>
        <CatalogueTabs productCount={products.data?.length} serviceCount={serviceCount.data} />
        {canEdit && (
          <Link
            to="/manage/$storeSlug/catalogue/new"
            params={{ storeSlug: store.slug }}
            className="ml-auto inline-flex h-10 items-center rounded-control bg-accent px-4 text-sm font-semibold text-accent-foreground no-underline hover:bg-accent-hover hover:text-accent-foreground"
          >
            New product
          </Link>
        )}
      </header>

      <CatalogueFilters search={search} categories={categories.data ?? []} onChange={setSearch} />

      {products.isPending ? (
        <SkeletonLoader heights={[44, 64, 64, 64, 64, 64]} label="Loading products" />
      ) : products.error ? (
        <ErrorState
          title="Couldn't load products"
          message={products.error.message}
          onRetry={() => void products.refetch()}
          retrying={products.isFetching}
        />
      ) : products.data.length === 0 ? (
        <EmptyState
          title="No products yet"
          message="Products you add will appear here, with their variants, stock and prices."
          action={
            canEdit ? (
              <Link to="/manage/$storeSlug/catalogue/new" params={{ storeSlug: store.slug }}>
                Add your first product
              </Link>
            ) : undefined
          }
        />
      ) : visible.length === 0 ? (
        <EmptyState
          title="No products match"
          message="Try a different search, or clear the filters to see everything."
          action={
            hasActiveFilters(search) ? (
              <Button variant="secondary" onClick={() => setSearch({})}>
                Clear filters
              </Button>
            ) : undefined
          }
        />
      ) : (
        <ProductTable products={visible} total={products.data.length} storeSlug={store.slug} />
      )}
    </div>
  )
}

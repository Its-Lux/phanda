import { useQuery } from '@tanstack/react-query'
import { Link, getRouteApi } from '@tanstack/react-router'

import { hasRole } from '@/shared/lib/roles'
import { EmptyState, ErrorState, LoadingState } from '@/shared/ui/feedback'

import { ProductEditor } from '../components/editor/ProductEditor'
import { emptyForm, toForm } from '../lib/productForm'
import { categoriesQuery, productQuery } from '../queries/catalogueQueries'

const manageRoute = getRouteApi('/_authed/manage/$storeSlug')
const editRoute = getRouteApi('/_authed/manage/$storeSlug/catalogue/$productId')

function Breadcrumb({ storeSlug }: { storeSlug: string }) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-5 sm:px-8">
      <Link
        to="/manage/$storeSlug/catalogue"
        params={{ storeSlug }}
        className="text-[13px] font-medium text-muted"
      >
        Catalogue /
      </Link>
    </div>
  )
}

/** Creating a product. Only staff who can edit reach this route. */
export function NewProductPage() {
  const { store } = manageRoute.useRouteContext()
  const categories = useQuery(categoriesQuery(store.id))

  return (
    <>
      <Breadcrumb storeSlug={store.slug} />
      <ProductEditor
        storeId={store.id}
        storeSlug={store.slug}
        initial={emptyForm()}
        categories={categories.data ?? []}
        readOnly={false}
      />
    </>
  )
}

/** Editing a product. Viewers see it read-only. */
export function EditProductPage() {
  const { store, role } = manageRoute.useRouteContext()
  const { productId } = editRoute.useParams()
  const product = useQuery(productQuery(store.id, productId))
  const categories = useQuery(categoriesQuery(store.id))

  let body
  if (product.isPending) {
    body = <LoadingState label="Loading product" />
  } else if (product.error) {
    body = (
      <ErrorState
        title="Couldn't load this product"
        message={product.error.message}
        onRetry={() => void product.refetch()}
        retrying={product.isFetching}
      />
    )
  } else if (!product.data) {
    body = (
      <EmptyState
        title="Product not found"
        message="It may have been removed, or the link is wrong."
        action={
          <Link to="/manage/$storeSlug/catalogue" params={{ storeSlug: store.slug }}>
            Back to the catalogue
          </Link>
        }
      />
    )
  } else {
    body = (
      <ProductEditor
        // A fresh editor per product, so switching products resets the form
        key={product.data.id}
        storeId={store.id}
        storeSlug={store.slug}
        productId={product.data.id}
        initial={toForm(product.data)}
        categories={categories.data ?? []}
        readOnly={!hasRole(role, 'member')}
      />
    )
  }

  return (
    <>
      <Breadcrumb storeSlug={store.slug} />
      {body}
    </>
  )
}

import { getRouteApi } from '@tanstack/react-router'

import { StoreStatusBanner } from '../components/StoreStatusBanner'

const storeRoute = getRouteApi('/s/$storeSlug')

/** Storefront landing page. The catalogue replaces the placeholder in step 4. */
export function StorefrontHomePage() {
  const { store } = storeRoute.useRouteContext()

  return (
    <section aria-labelledby="store-heading" className="mx-auto w-full max-w-4xl px-4 py-6">
      <h1 id="store-heading" className="text-2xl font-bold sm:text-3xl">
        {store.name}
      </h1>
      {store.city && <p className="mt-1 opacity-70">{store.city}</p>}
      <div className="mt-4">
        <StoreStatusBanner store={store} audience="shopper" />
      </div>
      <p className="mt-6 opacity-80">The catalogue will appear here.</p>
    </section>
  )
}

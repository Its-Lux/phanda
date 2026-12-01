import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'

import { EmptyState, ErrorState, LoadingState } from '@/shared/ui/feedback'

import { activeStoresQuery } from '../queries/storeQueries'

/** Platform home: the list of active stores. Nearby search comes later. */
export function StoreDirectoryPage() {
  const { data: stores, error, isPending, refetch, isFetching } = useQuery(activeStoresQuery())

  return (
    <section aria-labelledby="stores-heading" className="mx-auto w-full max-w-4xl px-4 py-6">
      <h1 id="stores-heading" className="text-2xl font-bold sm:text-3xl">
        Find a store
      </h1>

      {isPending ? (
        <LoadingState label="Loading stores" />
      ) : error ? (
        <ErrorState message={error.message} onRetry={() => void refetch()} retrying={isFetching} />
      ) : stores.length === 0 ? (
        <EmptyState title="No stores yet" message="Stores will appear here once they open." />
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stores.map((store) => (
            <li key={store.id}>
              <Link
                to="/s/$storeSlug"
                params={{ storeSlug: store.slug }}
                className="block h-full rounded-lg border border-current/15 p-4 transition hover:border-current/40 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span className="block font-semibold">{store.name}</span>
                {store.city && <span className="mt-1 block text-sm opacity-70">{store.city}</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

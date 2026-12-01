import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'

import { EmptyState, ErrorState, LoadingState } from '@/shared/ui/feedback'

import { ROLE_LABELS } from '../lib/roles'
import { myMembershipsQuery } from '../queries/storeQueries'

/** The stores the signed-in person works in, with links to manage each. */
export function MyStoresList({ userId }: { userId: string }) {
  const { data, error, isPending, refetch, isFetching } = useQuery(myMembershipsQuery(userId))

  return (
    <section aria-labelledby="my-stores-heading">
      <h2 id="my-stores-heading" className="text-lg font-semibold">
        Stores you work in
      </h2>
      {isPending ? (
        <LoadingState label="Loading your stores" className="py-6" />
      ) : error ? (
        <ErrorState
          message={error.message}
          onRetry={() => void refetch()}
          retrying={isFetching}
          className="py-6"
        />
      ) : data.length === 0 ? (
        <EmptyState
          title="No stores yet"
          message="Stores you create or are invited to will appear here."
          className="py-6"
        />
      ) : (
        <ul className="mt-3 divide-y divide-current/10 rounded-lg border border-current/15">
          {data.map(({ role, store }) => (
            <li
              key={store.id}
              className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium">{store.name}</p>
                <p className="text-sm opacity-70">
                  {ROLE_LABELS[role]}
                  {!store.is_active && ', deactivated'}
                </p>
              </div>
              <div className="flex gap-4 text-sm">
                <Link
                  to="/manage/$storeSlug"
                  params={{ storeSlug: store.slug }}
                  className="underline underline-offset-4"
                >
                  Manage
                </Link>
                <Link
                  to="/s/$storeSlug"
                  params={{ storeSlug: store.slug }}
                  className="underline underline-offset-4"
                >
                  Storefront
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

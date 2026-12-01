import type { StoreSummary } from '../types'

interface StoreStatusBannerProps {
  store: Pick<StoreSummary, 'is_active' | 'suspended_at'>
  audience: 'shopper' | 'staff'
}

/** Explains why a store is not trading. Renders nothing for an active store. */
export function StoreStatusBanner({ store, audience }: StoreStatusBannerProps) {
  if (store.is_active && !store.suspended_at) return null

  const message = store.suspended_at
    ? audience === 'staff'
      ? 'This store has been suspended by the platform. Shoppers cannot see it.'
      : 'This store is currently unavailable.'
    : audience === 'staff'
      ? 'This store is deactivated. Shoppers cannot see it until it is reactivated.'
      : 'This store is currently closed.'

  return (
    <p
      role="status"
      className="rounded-md border border-amber-500/50 bg-amber-500/10 px-4 py-3 text-sm"
    >
      {message}
    </p>
  )
}

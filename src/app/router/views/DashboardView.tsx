import { getRouteApi } from '@tanstack/react-router'
import { DashboardPage } from '@/features/dashboard'
import { StoreStatusBanner } from '@/features/stores'

const manageRoute = getRouteApi('/_authed/manage/$storeSlug')

/**
 * The dashboard with the store's status notice. The app composes them
 * because features may not import each other.
 */
export function DashboardView() {
  const { store } = manageRoute.useRouteContext()
  return <DashboardPage notice={<StoreStatusBanner store={store} audience="staff" />} />
}

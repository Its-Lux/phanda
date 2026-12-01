import { getRouteApi } from '@tanstack/react-router'
import { AccountPage } from '@/features/auth'
import { MyStoresList } from '@/features/stores'

const route = getRouteApi('/_authed/account')

/**
 * Composes the account page from two features. The app does the composing
 * because features may not import each other.
 */
export function AccountView() {
  const { session } = route.useRouteContext()
  return (
    <AccountPage>
      <MyStoresList userId={session.userId} />
    </AccountPage>
  )
}

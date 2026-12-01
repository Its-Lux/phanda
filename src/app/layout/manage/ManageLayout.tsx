import { Outlet, getRouteApi, useRouterState } from '@tanstack/react-router'

import { useAuth } from '@/shared/lib/auth'

import { ManageBottomTabs } from './ManageBottomTabs'
import { ManageSidebar } from './ManageSidebar'
import { ManageTopBar } from './ManageTopBar'
import { activeItem, navForRole } from './manageNav'

const manageRoute = getRouteApi('/_authed/manage/$storeSlug')

/**
 * The staff shell from the hi-fi design: teal top bar, sidebar grouped by
 * job from 1024 px, bottom tabs below that. Menu items a role can't open
 * are removed, never greyed out.
 */
export function ManageLayout() {
  const { store, role, session } = manageRoute.useRouteContext()
  const auth = useAuth()
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  const groups = navForRole(role)
  const active = activeItem(groups, pathname, store.slug)
  const email = auth.status === 'signedIn' ? (auth.user.email ?? '') : ''

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <a
        href="#manage-main"
        className="sr-only z-50 rounded-control bg-surface px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <ManageTopBar
        store={store}
        role={role}
        userId={session.userId}
        email={email}
        pageTitle={active?.label}
      />
      <div className="flex min-h-0 flex-1">
        <ManageSidebar groups={groups} active={active} storeSlug={store.slug} />
        <main
          id="manage-main"
          tabIndex={-1}
          className="min-w-0 flex-1 pb-[calc(3.5rem+env(safe-area-inset-bottom,0px))] focus:outline-none lg:pb-0"
        >
          <Outlet />
        </main>
      </div>
      <ManageBottomTabs groups={groups} active={active} storeSlug={store.slug} />
    </div>
  )
}

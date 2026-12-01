import { Outlet, useNavigate, useRouterState } from '@tanstack/react-router'
import { Footer, ThemeToggle } from '@/shared/ui'
import { ResponsiveNavbar, type MobileNavVariant } from '@/shared/ui/layout'
import { useAuth } from '@/shared/lib/auth'
import { useFullBleed } from '@/app/router/useFullBleed'
import { useAuthRouterSync } from '@/app/router/useAuthRouterSync'
import { useOwnShell } from '@/app/router/useOwnShell'
// plop:nav-icon-import
import { FaHome, FaBook, FaUser, FaSignInAlt } from 'react-icons/fa'

// 'drawer' = hamburger and slide-in menu, 'bottom' = fixed bottom bar
const mobileVariant: MobileNavVariant = 'bottom'

// A fixed bottom bar sits over the page, so reserve its height below md
const bottomInset =
  mobileVariant === 'bottom' ? 'max-md:pb-[calc(3.75rem_+_env(safe-area-inset-bottom,0px))]' : ''

export function Layout() {
  const navigate = useNavigate()
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const fullBleed = useFullBleed()
  const auth = useAuth()
  const ownShell = useOwnShell()
  useAuthRouterSync()

  // While the session is still loading, show neither link, so the bar
  // doesn't flash "Sign in" for someone who is signed in.
  const accountItem =
    auth.status === 'signedIn'
      ? [{ label: 'Account', href: '/account', icon: FaUser, isActive: pathname === '/account' }]
      : auth.status === 'signedOut'
        ? [
            {
              label: 'Sign in',
              href: '/sign-in',
              icon: FaSignInAlt,
              isActive: pathname === '/sign-in',
            },
          ]
        : []

  const items = [
    { label: 'Home', href: '/', icon: FaHome, isActive: pathname === '/' },
    // NOTE: Do not remove the following line. It is used by plop to add new navigation links.
    // plop:nav-link
    ...accountItem,
    ...(import.meta.env.DEV
      ? [{ label: 'Guide', href: '/guide', icon: FaBook, isActive: pathname === '/guide' }]
      : []),
  ]

  // The staff area draws its own top bar and sidebar
  if (ownShell) return <Outlet />

  // Full-bleed pages fill the window exactly and run under the floating
  // navbar; the page itself never scrolls, its panels do.
  const shell = fullBleed ? 'h-dvh overflow-hidden' : 'min-h-screen'
  const mainSpacing = fullBleed ? 'relative flex min-h-0 flex-col' : 'pt-6 md:pt-24'

  return (
    <div className={`flex flex-col bg-background text-foreground ${shell}`}>
      <ResponsiveNavbar
        brand="Phanda"
        items={items}
        actions={<ThemeToggle />}
        mobileVariant={mobileVariant}
        onNavigate={(href) => navigate({ href })}
      />
      <main className={`flex-1 ${mainSpacing} ${bottomInset}`}>
        <Outlet />
      </main>
      {!fullBleed && (
        <Footer copyright={`\u00a9 ${new Date().getFullYear()} Phanda`} hideOnMobile />
      )}
    </div>
  )
}

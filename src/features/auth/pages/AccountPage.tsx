import type { ReactNode } from 'react'

import { useAuth } from '@/shared/lib/auth'
import { LoadingState } from '@/shared/ui/feedback'

import { useSignOut } from '../hooks/useAuthMutations'

/**
 * The signed-in person's account. Other features add sections through
 * `children`; the app route composes them, so features never import each other.
 */
export function AccountPage({ children }: { children?: ReactNode }) {
  const auth = useAuth()
  const signOut = useSignOut()

  if (auth.status !== 'signedIn') return <LoadingState label="Loading your account" />

  return (
    <section aria-labelledby="account-heading" className="mx-auto w-full max-w-2xl px-4 py-6">
      <h1 id="account-heading" className="text-2xl font-bold sm:text-3xl">
        Your account
      </h1>
      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
        <dt className="opacity-70">Email</dt>
        <dd className="break-all">{auth.user.email}</dd>
        <dt className="opacity-70">Status</dt>
        <dd>{auth.emailConfirmed ? 'Confirmed' : 'Waiting for email confirmation'}</dd>
      </dl>

      {children && <div className="mt-8">{children}</div>}

      <div className="mt-8">
        <button
          type="button"
          onClick={() => signOut.mutate()}
          disabled={signOut.isPending}
          className="rounded-md border border-current px-4 py-2 text-sm font-medium disabled:opacity-50"
        >
          {signOut.isPending ? 'Signing out...' : 'Sign out'}
        </button>
        {signOut.error && (
          <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">
            {signOut.error.message}
          </p>
        )}
      </div>
    </section>
  )
}

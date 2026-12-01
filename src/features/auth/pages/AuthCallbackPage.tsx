import { Link, getRouteApi, useNavigate } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

import { useAuth } from '@/shared/lib/auth'
import { LoadingState } from '@/shared/ui/feedback'

import { AuthCard } from '../components/AuthCard'
import { resolveRedirect, safeRedirect } from '../lib/safeRedirect'

const route = getRouteApi('/auth/callback')

/** How long to wait for the session before assuming the link can't sign in here. */
const GIVE_UP_MS = 10_000

/**
 * Where confirmation links land. supabase-js swaps the code in the URL for a
 * session on its own; this page waits for that, then moves on.
 */
export function AuthCallbackPage() {
  const search = route.useSearch()
  const redirect = safeRedirect(search.redirect)
  const linkError = search.error_description
  const auth = useAuth()
  const navigate = useNavigate()
  const [gaveUp, setGaveUp] = useState(false)

  useEffect(() => {
    if (auth.status === 'signedIn') {
      void navigate({ href: resolveRedirect(redirect), replace: true })
    }
  }, [auth.status, navigate, redirect])

  useEffect(() => {
    const timer = window.setTimeout(() => setGaveUp(true), GIVE_UP_MS)
    return () => window.clearTimeout(timer)
  }, [])

  if (linkError || gaveUp) {
    return (
      <AuthCard title="This link didn't sign you in">
        <div role="alert" className="flex flex-col gap-3">
          <p>
            {linkError ??
              'The link may have expired, or it was opened in a different browser from the one you signed up in.'}
          </p>
          <p>If you confirmed your email, you can sign in now.</p>
          <Link
            to="/sign-in"
            search={{ redirect }}
            className="self-start underline underline-offset-4"
          >
            Go to sign in
          </Link>
        </div>
      </AuthCard>
    )
  }

  return (
    <AuthCard title="Signing you in">
      <LoadingState label="Confirming your link" className="py-4" />
    </AuthCard>
  )
}

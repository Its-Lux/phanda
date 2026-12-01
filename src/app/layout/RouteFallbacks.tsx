import { Link, type ErrorComponentProps, useRouter } from '@tanstack/react-router'
import { useEffect } from 'react'

import { AccessDeniedError } from '@/app/router/guards'
import { DatabaseError } from '@/shared/lib/supabase'
import { ErrorState, LoadingState } from '@/shared/ui/feedback'

interface NotFoundPageProps {
  title?: string
  message?: string
}

export function NotFoundPage({
  title = 'Page not found',
  message = "The page you're looking for doesn't exist or has moved.",
}: NotFoundPageProps) {
  return (
    <section className="mx-auto max-w-md px-4 py-16 text-center">
      <p className="text-sm font-semibold opacity-60">404</p>
      <h1 className="mt-2 text-2xl font-bold">{title}</h1>
      <p className="mt-2 opacity-80">{message}</p>
      <Link to="/" className="mt-6 inline-block underline underline-offset-4">
        Go to the home page
      </Link>
    </section>
  )
}

/** The app-wide 404, used by the root route. */
export function DefaultNotFoundPage() {
  return <NotFoundPage />
}

export function StoreNotFoundPage() {
  return (
    <NotFoundPage
      title="Store not found"
      message="This store doesn't exist, or it isn't open to the public right now."
    />
  )
}

/** Shown when a route's guard or loader fails. Retry re-runs the guards. */
export function RouteErrorPage({ error, reset }: ErrorComponentProps) {
  const router = useRouter()

  useEffect(() => {
    if (!(error instanceof AccessDeniedError)) console.error('Route failed:', error)
  }, [error])

  if (error instanceof AccessDeniedError) {
    return (
      <section role="alert" className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">No access</h1>
        <p className="mt-2 opacity-80">{error.message}</p>
        <Link to="/account" className="mt-6 inline-block underline underline-offset-4">
          Go to your account
        </Link>
      </section>
    )
  }

  return (
    <ErrorState
      // Only DatabaseError messages are written for people; others may be technical
      message={
        error instanceof DatabaseError ? error.message : 'Something went wrong. Please try again.'
      }
      onRetry={() => {
        reset()
        void router.invalidate()
      }}
      className="px-4"
    />
  )
}

export function PendingPage() {
  return <LoadingState />
}

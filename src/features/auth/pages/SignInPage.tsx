import { Link, getRouteApi } from '@tanstack/react-router'

import { AuthCard } from '../components/AuthCard'
import { safeRedirect } from '../lib/safeRedirect'
import { SignInForm } from '../components/SignInForm'

const route = getRouteApi('/sign-in')

export function SignInPage() {
  const redirect = safeRedirect(route.useSearch().redirect)

  return (
    <AuthCard
      title="Sign in"
      footer={
        <>
          New here?{' '}
          <Link to="/sign-up" search={{ redirect }} className="underline underline-offset-4">
            Create an account
          </Link>
        </>
      }
    >
      <SignInForm redirect={redirect} />
    </AuthCard>
  )
}

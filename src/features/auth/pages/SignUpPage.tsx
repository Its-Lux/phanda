import { Link, getRouteApi } from '@tanstack/react-router'

import { AuthCard } from '../components/AuthCard'
import { safeRedirect } from '../lib/safeRedirect'
import { SignUpForm } from '../components/SignUpForm'

const route = getRouteApi('/sign-up')

export function SignUpPage() {
  const redirect = safeRedirect(route.useSearch().redirect)

  return (
    <AuthCard
      title="Create an account"
      footer={
        <>
          Already have an account?{' '}
          <Link to="/sign-in" search={{ redirect }} className="underline underline-offset-4">
            Sign in
          </Link>
        </>
      }
    >
      <SignUpForm redirect={redirect} />
    </AuthCard>
  )
}

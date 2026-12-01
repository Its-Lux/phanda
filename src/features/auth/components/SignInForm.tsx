import { type FormEvent, useState } from 'react'

import { AuthFailure } from '../api/authApi'
import { useSignIn } from '../hooks/useAuthMutations'
import { ResendConfirmation } from './ResendConfirmation'
import { SubmitButton } from './SubmitButton'
import { TextField } from './TextField'

export function SignInForm({ redirect }: { redirect: string | undefined }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const signIn = useSignIn(redirect)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    signIn.mutate({ email: email.trim(), password })
  }

  const needsConfirmation =
    signIn.error instanceof AuthFailure && signIn.error.code === 'email_not_confirmed'

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <TextField
        label="Password"
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      {signIn.error && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {signIn.error.message}
        </p>
      )}
      {needsConfirmation && <ResendConfirmation email={email.trim()} redirect={redirect} />}
      <SubmitButton label="Sign in" pendingLabel="Signing in..." pending={signIn.isPending} />
    </form>
  )
}

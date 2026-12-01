import { type FormEvent, useState } from 'react'

import { useSignUp } from '../hooks/useAuthMutations'
import { ResendConfirmation } from './ResendConfirmation'
import { SubmitButton } from './SubmitButton'
import { TextField } from './TextField'

export function SignUpForm({ redirect }: { redirect: string | undefined }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const signUp = useSignUp(redirect)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    signUp.mutate({ email: email.trim(), password })
  }

  if (signUp.data?.needsConfirmation) {
    return (
      <div role="status" className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Check your email</h2>
        <p>
          We sent a confirmation link to <strong>{email.trim()}</strong>. Open it on this device to
          finish signing up.
        </p>
        <ResendConfirmation email={email.trim()} redirect={redirect} />
      </div>
    )
  }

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
        autoComplete="new-password"
        required
        minLength={8}
        hint="At least 8 characters."
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      {signUp.error && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {signUp.error.message}
        </p>
      )}
      <SubmitButton
        label="Create account"
        pendingLabel="Creating account..."
        pending={signUp.isPending}
      />
    </form>
  )
}

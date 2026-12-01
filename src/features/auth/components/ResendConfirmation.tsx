import { useResendConfirmation } from '../hooks/useAuthMutations'

interface ResendConfirmationProps {
  email: string
  redirect: string | undefined
}

/** Sends the confirmation email again, with feedback for each outcome. */
export function ResendConfirmation({ email, redirect }: ResendConfirmationProps) {
  const resend = useResendConfirmation(redirect)

  return (
    <div className="text-sm">
      <button
        type="button"
        onClick={() => resend.mutate(email)}
        disabled={resend.isPending || resend.isSuccess}
        className="underline underline-offset-4 disabled:no-underline disabled:opacity-60"
      >
        {resend.isPending ? 'Sending...' : 'Resend the confirmation email'}
      </button>
      <p role="status" aria-live="polite" className="mt-1">
        {resend.isSuccess && 'Sent. Check your inbox and spam folder.'}
      </p>
      {resend.error && (
        <p role="alert" className="mt-1 text-red-600 dark:text-red-400">
          {resend.error.message}
        </p>
      )}
    </div>
  )
}

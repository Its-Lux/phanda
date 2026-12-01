import { Button } from '../Button'

interface ErrorStateProps {
  title?: string
  message: string
  onRetry?: () => void
  retrying?: boolean
  className?: string
}

/** An error message with an optional retry button. */
export function ErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
  retrying = false,
  className = '',
}: ErrorStateProps) {
  return (
    <div role="alert" className={`mx-auto max-w-md py-12 text-center ${className}`}>
      <h2 className="font-display text-xl">{title}</h2>
      <p className="mt-2 text-muted">{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry} isLoading={retrying} className="mt-4">
          {retrying ? 'Retrying...' : 'Try again'}
        </Button>
      )}
    </div>
  )
}

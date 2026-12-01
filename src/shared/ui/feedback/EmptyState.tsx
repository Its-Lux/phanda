import type { ReactNode } from 'react'

interface EmptyStateProps {
  title: string
  message?: string
  action?: ReactNode
  className?: string
}

/** Shown when a list or page has nothing to display yet. */
export function EmptyState({ title, message, action, className = '' }: EmptyStateProps) {
  return (
    <div className={`mx-auto max-w-md py-12 text-center ${className}`}>
      <h2 className="font-display text-xl">{title}</h2>
      {message && <p className="mt-2 text-muted">{message}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

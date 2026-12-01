import type { ReactNode } from 'react'

/**
 * The design's status colours. The older names still work: `warning` shows
 * as pending, `info` as confirmed and `default` as a plain neutral tag.
 */
export type BadgeVariant =
  | 'default'
  | 'pending'
  | 'confirmed'
  | 'success'
  | 'refunded'
  | 'neutral'
  | 'danger'
  | 'warning'
  | 'info'

interface BadgeProps {
  variant?: BadgeVariant
  /** The small dot before the label. On by default for status variants. */
  dot?: boolean
  children: ReactNode
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'border border-border bg-surface text-foreground',
  pending: 'bg-status-pending-bg text-status-pending',
  confirmed: 'bg-status-confirmed-bg text-status-confirmed',
  success: 'bg-status-success-bg text-status-success',
  refunded: 'bg-status-refunded-bg text-status-refunded',
  neutral: 'bg-status-neutral-bg text-status-neutral',
  danger: 'bg-status-danger-bg text-status-danger',
  warning: 'bg-status-pending-bg text-status-pending',
  info: 'bg-status-confirmed-bg text-status-confirmed',
}

export function Badge({ variant = 'default', dot, children }: BadgeProps) {
  const showDot = dot ?? variant !== 'default'
  return (
    <span
      className={`inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-[12.5px] font-semibold ${variantClasses[variant]}`}
    >
      {showDot && <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  )
}

import type { ReactNode } from 'react'

interface CardProps {
  title?: ReactNode
  /** Shown at the right of the title row, for example a "Show all" link. */
  action?: ReactNode
  footer?: ReactNode
  children: ReactNode
  className?: string
}

export function Card({ title, action, footer, children, className = '' }: CardProps) {
  return (
    <div className={`rounded-card border border-border bg-surface shadow-card ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
          <div className="text-[15px] font-semibold text-foreground">{title}</div>
          {action}
        </div>
      )}
      <div className="px-5 py-4">{children}</div>
      {footer && <div className="border-t border-border px-5 py-3.5">{footer}</div>}
    </div>
  )
}

import { forwardRef, type ButtonHTMLAttributes } from 'react'

export type ButtonVariant =
  'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'blocked' | 'store'
export type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-foreground hover:bg-accent-hover',
  secondary: 'border border-border-strong bg-surface text-foreground hover:bg-sand',
  outline: 'border border-border-strong bg-transparent text-foreground hover:bg-surface',
  ghost: 'bg-transparent text-foreground hover:bg-sand',
  destructive: 'bg-status-danger text-surface hover:brightness-95',
  // An action that can't run right now. Show the reason next to it.
  blocked: 'cursor-not-allowed border border-dashed border-border-dashed text-muted-foreground',
  // Storefront call to action, in the store's own accent colour
  store: 'rounded-full bg-store text-store-foreground hover:brightness-95',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-[13px]',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    isLoading = false,
    disabled,
    className = '',
    children,
    type = 'button',
    onClick,
    ...rest
  },
  ref,
) {
  const isBlocked = variant === 'blocked'
  return (
    <button
      ref={ref}
      type={type}
      // A blocked button stays focusable so its reason can be reached, but
      // it does nothing and says so to assistive technology.
      disabled={!isBlocked && (disabled || isLoading)}
      aria-disabled={isBlocked || undefined}
      aria-busy={isLoading || undefined}
      onClick={isBlocked ? undefined : onClick}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
        variant === 'store' ? '' : 'rounded-control'
      } ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...rest}
    >
      {isLoading && (
        <span
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  )
})

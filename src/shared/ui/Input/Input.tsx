import { forwardRef, type InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { error, className = '', id, ...rest },
  ref,
) {
  return (
    <div className="flex flex-col gap-1">
      <input
        ref={ref}
        id={id}
        aria-invalid={!!error}
        aria-describedby={error && id ? `${id}-error` : undefined}
        className={`h-10 rounded-control border bg-surface px-3 text-sm text-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 ${
          error ? 'border-status-danger' : 'border-input'
        } ${className}`}
        {...rest}
      />
      {error && (
        <p id={id ? `${id}-error` : undefined} className="text-sm text-status-danger">
          {error}
        </p>
      )}
    </div>
  )
})

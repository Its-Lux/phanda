import { forwardRef, useId, type SelectHTMLAttributes } from 'react'

export interface SelectOption {
  label: string
  value: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[]
  error?: string
  placeholder?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { options, error, placeholder, className = '', id, ...rest },
  ref,
) {
  // The error needs an id so the select can point at it, even when the
  // caller didn't pass one.
  const fallbackId = useId()
  const errorId = `${id ?? fallbackId}-error`

  return (
    <div className="flex flex-col gap-1">
      <select
        ref={ref}
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={`h-10 rounded-control border bg-surface px-3 text-sm text-foreground disabled:cursor-not-allowed disabled:opacity-50 ${
          error ? 'border-status-danger' : 'border-input'
        } ${className}`}
        {...rest}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={errorId} className="text-sm text-status-danger">
          {error}
        </p>
      )}
    </div>
  )
})

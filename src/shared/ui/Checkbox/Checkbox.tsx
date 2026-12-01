import { forwardRef, type InputHTMLAttributes } from 'react'

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, className = '', id, ...rest },
  ref,
) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-foreground">
      <input
        ref={ref}
        type="checkbox"
        id={id}
        // accent-color is what tints a native checkbox; text colour does not
        className={`size-4 rounded border-input accent-accent disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...rest}
      />
      {label}
    </label>
  )
})

import { forwardRef, type InputHTMLAttributes } from 'react'

interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { label, className = '', id, ...rest },
  ref,
) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-foreground">
      <input
        ref={ref}
        type="radio"
        id={id}
        // accent-color is what tints a native radio; text colour does not
        className={`size-4 border-input accent-accent disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...rest}
      />
      {label}
    </label>
  )
})

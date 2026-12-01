import { type InputHTMLAttributes, useId } from 'react'

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className'> {
  label: string
  hint?: string
}

/** A labelled input. The hint is linked for screen readers. */
export function TextField({ label, hint, ...inputProps }: TextFieldProps) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        aria-describedby={hintId}
        className="rounded-md border border-current/25 bg-transparent px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-1"
        {...inputProps}
      />
      {hint && (
        <p id={hintId} className="text-xs opacity-70">
          {hint}
        </p>
      )}
    </div>
  )
}

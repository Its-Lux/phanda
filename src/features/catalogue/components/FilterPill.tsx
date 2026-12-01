import type { SelectHTMLAttributes } from 'react'

interface FilterPillProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  options: { value: string; label: string }[]
}

/** A compact native select styled as the design's filter pill. */
export function FilterPill({ label, options, className = '', ...rest }: FilterPillProps) {
  return (
    <select
      aria-label={label}
      className={`h-9 rounded-full border border-border bg-surface px-3 text-[13px] font-semibold text-foreground ${className}`}
      {...rest}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}

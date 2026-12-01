import { FaMinus, FaPlus } from 'react-icons/fa'

interface QuantityStepperProps {
  value: number
  min?: number
  max: number
  onChange: (value: number) => void
  /** What is being counted, for screen readers, such as "Hair dryer quantity". */
  label: string
  disabled?: boolean
}

const button =
  'flex size-9 items-center justify-center text-foreground hover:bg-sand disabled:cursor-not-allowed disabled:opacity-40'

/** Minus, the number, plus. 36 px buttons; arrow keys work on the number. */
export function QuantityStepper({
  value,
  min = 0,
  max,
  onChange,
  label,
  disabled = false,
}: QuantityStepperProps) {
  const clamp = (next: number) => Math.min(max, Math.max(min, next))
  return (
    <div className="inline-flex items-center overflow-hidden rounded-control border border-input bg-surface">
      <button
        type="button"
        className={button}
        disabled={disabled || value <= min}
        onClick={() => onChange(clamp(value - 1))}
        aria-label={`Decrease ${label}`}
      >
        <FaMinus className="size-2.5" aria-hidden="true" />
      </button>
      <input
        type="number"
        inputMode="numeric"
        aria-label={label}
        value={value}
        min={min}
        max={max}
        disabled={disabled}
        onChange={(event) => {
          const next = Number.parseInt(event.target.value, 10)
          onChange(Number.isNaN(next) ? min : clamp(next))
        }}
        className="money h-9 w-11 border-x border-input bg-transparent text-center text-sm [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button
        type="button"
        className={button}
        disabled={disabled || value >= max}
        onClick={() => onChange(clamp(value + 1))}
        aria-label={`Increase ${label}`}
      >
        <FaPlus className="size-2.5" aria-hidden="true" />
      </button>
    </div>
  )
}

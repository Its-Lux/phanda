interface LoadingStateProps {
  label?: string
  className?: string
}

/** A centred spinner with a screen-reader label. */
export function LoadingState({ label = 'Loading', className = '' }: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 py-12 ${className}`}
    >
      <span
        aria-hidden="true"
        className="size-8 animate-spin rounded-full border-4 border-current border-t-transparent opacity-60"
      />
      <span className="text-sm opacity-70">{label}...</span>
    </div>
  )
}

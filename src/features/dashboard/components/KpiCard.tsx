interface KpiCardProps {
  label: string
  value: string
  /** Percentage change against the comparison period; null hides it. */
  change?: number | null
  compareLabel?: string
  /** A short line under the value, such as "9 today". */
  sub?: string
}

/** One figure in the KPI row, with an up or down change in words as well as colour. */
export function KpiCard({ label, value, change, compareLabel, sub }: KpiCardProps) {
  const hasChange = change !== undefined && change !== null
  const up = hasChange && change >= 0
  return (
    <div className="flex flex-col gap-1.5 rounded-card border border-border bg-surface px-5 py-4 shadow-card">
      <span className="text-[13px] font-medium text-muted">{label}</span>
      <span className="money text-[26px] font-semibold leading-tight">{value}</span>
      {hasChange && (
        <span
          className={`text-[13px] font-semibold ${up ? 'text-status-success' : 'text-status-danger'}`}
        >
          <span aria-hidden="true">{up ? '\u25b2' : '\u25bc'} </span>
          {Math.abs(change)}%
          <span className="sr-only">
            {` ${up ? 'up' : 'down'}${compareLabel ? ` on ${compareLabel}` : ''}`}
          </span>
        </span>
      )}
      {sub && <span className="text-[13px] text-muted">{sub}</span>}
    </div>
  )
}

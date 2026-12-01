import type { StockLevel } from '../lib/stock'

interface StockBadgeProps {
  level: StockLevel
  quantity: number | null
}

const tone: Record<'low' | 'out', string> = {
  low: 'bg-status-pending-bg text-status-pending',
  out: 'bg-status-danger-bg text-status-danger',
}

/** Low and out-of-stock carry a word as well as a colour, never colour alone. */
export function StockBadge({ level, quantity }: StockBadgeProps) {
  if (level === 'untracked') return <span className="text-muted-foreground">Not tracked</span>
  if (level === 'ok') return <span className="money">{quantity}</span>
  return (
    <span
      className={`inline-flex h-[22px] items-center gap-1.5 rounded-full px-2 text-xs font-semibold ${tone[level]}`}
    >
      {level === 'out' ? 'Out' : <span className="money">{quantity} low</span>}
    </span>
  )
}

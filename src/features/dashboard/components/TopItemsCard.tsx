import { formatCents } from '@/shared/lib/money'

import type { TopItem } from '../types'

/** Best sellers this period, by sales excl. VAT (what the report gives). */
export function TopItemsList({ items }: { items: TopItem[] }) {
  if (items.length === 0)
    return <p className="py-2 text-sm text-muted">No sales in this period yet.</p>
  const max = Math.max(1, ...items.map((item) => item.revenueExclCents))
  return (
    <ol className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item.id} className="flex flex-col gap-1.5">
          <span className="flex items-baseline justify-between gap-3 text-sm">
            <span className="truncate font-medium">{item.name}</span>
            <span className="money shrink-0 font-semibold">
              {formatCents(item.revenueExclCents)}
            </span>
          </span>
          <span className="h-1.5 overflow-hidden rounded-full bg-well" aria-hidden="true">
            <span
              className="block h-full rounded-full bg-accent"
              style={{ width: `${Math.round((item.revenueExclCents / max) * 100)}%` }}
            />
          </span>
        </li>
      ))}
    </ol>
  )
}

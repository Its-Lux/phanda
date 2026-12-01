import { formatCentsRange, inclVatCents, parseRandToCents } from '@/shared/lib/money'

import { levelFor } from '../../lib/stock'
import { type VariantForm, parseStock } from '../../lib/productForm'

interface SummaryCardProps {
  variants: VariantForm[]
  taxRateBps: number
}

/** Live totals as the form changes: variants, low stock and the price range. */
export function SummaryCard({ variants, taxRateBps }: SummaryCardProps) {
  const active = variants.filter((variant) => variant.isActive)
  const prices = active
    .map((variant) => parseRandToCents(variant.price))
    .filter((cents): cents is number => cents !== null)
  const low = active.filter((variant) => {
    if (!variant.trackInventory) return false
    const stock = parseStock(variant.stock)
    return stock !== null && levelFor(stock) !== 'ok'
  }).length

  return (
    <section
      aria-labelledby="summary-title"
      className="flex flex-col gap-1.5 rounded-card border border-border bg-surface px-5 py-[18px]"
    >
      <h2 id="summary-title" className="eyebrow">
        Summary
      </h2>
      <p className="mt-1 text-[14.5px] font-semibold">
        {active.length} {active.length === 1 ? 'variant' : 'variants'}
        {low > 0 && ` \u00b7 ${low} low stock`}
      </p>
      {prices.length > 0 && (
        <>
          <p className="money text-[13.5px]">
            {formatCentsRange(Math.min(...prices), Math.max(...prices))} excl.
          </p>
          <p className="money text-[13.5px] text-muted">
            {formatCentsRange(
              inclVatCents(Math.min(...prices), taxRateBps),
              inclVatCents(Math.max(...prices), taxRateBps),
            )}{' '}
            incl. VAT
          </p>
        </>
      )}
    </section>
  )
}

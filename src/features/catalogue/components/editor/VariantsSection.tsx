import { FaPlus, FaTimes } from 'react-icons/fa'

import { formatCents, inclVatCents, parseRandToCents } from '@/shared/lib/money'
import { Button } from '@/shared/ui/Button'

import { type Problem, type VariantForm, newVariant } from '../../lib/productForm'
import { EditorCard } from './EditorCard'

interface VariantsSectionProps {
  variants: VariantForm[]
  taxRateBps: number
  readOnly: boolean
  problems: Problem[]
  onChange: (variants: VariantForm[]) => void
}

const input =
  'h-[34px] w-full rounded-lg border bg-surface px-2.5 text-[13px] text-foreground read-only:bg-transparent disabled:opacity-60'
const head = 'eyebrow px-2 py-2.5 first:pl-3.5 last:pr-3.5'
const cell = 'px-2 py-2 first:pl-3.5 last:pr-3.5 align-top'

/**
 * Each variant is a row with its own name, SKU, price and stock. Saved
 * variants are switched off rather than deleted, because past orders still
 * point at them; unsaved rows can be removed.
 */
export function VariantsSection({
  variants,
  taxRateBps,
  readOnly,
  problems,
  onChange,
}: VariantsSectionProps) {
  function update(id: string, patch: Partial<VariantForm>) {
    onChange(variants.map((variant) => (variant.id === id ? { ...variant, ...patch } : variant)))
  }

  function problemFor(id: string, field: Problem['field']) {
    return problems.find((problem) => problem.variantId === id && problem.field === field)
  }

  return (
    <EditorCard
      id="variants"
      title="Variants"
      description="Prices are excl. VAT; that is what's stored. Incl. VAT is what customers pay."
    >
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[680px] border-collapse text-sm">
          <thead className="bg-background">
            <tr>
              <th className={`${head} text-left`}>Variant</th>
              <th className={`${head} w-[170px] text-left`}>SKU</th>
              <th className={`${head} w-[120px] text-right`}>Excl. VAT</th>
              <th className={`${head} w-[110px] text-right`}>Incl. VAT</th>
              <th className={`${head} w-[84px] text-right`}>Stock</th>
              <th className={`${head} w-[76px] text-center`}>On sale</th>
              {!readOnly && (
                <th className={`${head} w-10`}>
                  <span className="sr-only">Remove</span>
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {variants.map((variant, index) => {
              const label = variant.name.trim() || `Variant ${index + 1}`
              const skuProblem = problemFor(variant.id, 'sku')
              const priceProblem = problemFor(variant.id, 'price')
              const stockProblem = problemFor(variant.id, 'stock')
              const rowProblems = [skuProblem, priceProblem, stockProblem].filter(
                (problem): problem is Problem => problem !== undefined,
              )
              const errorId = `${variant.id}-errors`
              const cents = parseRandToCents(variant.price)
              return (
                <tr
                  key={variant.id}
                  className={`border-t border-well ${variant.isActive ? '' : 'opacity-60'}`}
                >
                  <td className={cell}>
                    <input
                      aria-label={`${label} name`}
                      placeholder="For example 250 ml"
                      value={variant.name}
                      readOnly={readOnly}
                      maxLength={120}
                      onChange={(event) => update(variant.id, { name: event.target.value })}
                      className={`${input} border-input`}
                    />
                    {rowProblems.length > 0 && (
                      <ul id={errorId} className="mt-1.5 flex flex-col gap-0.5">
                        {rowProblems.map((problem) => (
                          <li
                            key={problem.message}
                            className="text-[12.5px] font-medium text-status-danger"
                          >
                            {problem.message}
                          </li>
                        ))}
                      </ul>
                    )}
                  </td>
                  <td className={cell}>
                    <input
                      aria-label={`${label} SKU`}
                      aria-invalid={Boolean(skuProblem)}
                      aria-describedby={skuProblem ? errorId : undefined}
                      value={variant.sku}
                      readOnly={readOnly}
                      maxLength={64}
                      onChange={(event) => update(variant.id, { sku: event.target.value })}
                      className={`${input} ${skuProblem ? 'border-status-danger ring-3 ring-status-danger-bg' : 'border-input'}`}
                    />
                  </td>
                  <td className={cell}>
                    <input
                      aria-label={`${label} price excl. VAT, in rand`}
                      aria-invalid={Boolean(priceProblem)}
                      aria-describedby={priceProblem ? errorId : undefined}
                      inputMode="decimal"
                      value={variant.price}
                      readOnly={readOnly}
                      onChange={(event) => update(variant.id, { price: event.target.value })}
                      className={`${input} money text-right ${priceProblem ? 'border-status-danger ring-3 ring-status-danger-bg' : 'border-input'}`}
                    />
                  </td>
                  <td className={`${cell} money pt-[15px] text-right text-muted`}>
                    {cents === null ? '\u2013' : formatCents(inclVatCents(cents, taxRateBps))}
                  </td>
                  <td className={cell}>
                    {variant.trackInventory ? (
                      <input
                        aria-label={`${label} stock on hand`}
                        aria-invalid={Boolean(stockProblem)}
                        aria-describedby={stockProblem ? errorId : undefined}
                        inputMode="numeric"
                        value={variant.stock}
                        readOnly={readOnly}
                        onChange={(event) => update(variant.id, { stock: event.target.value })}
                        className={`${input} money text-right ${stockProblem ? 'border-status-danger ring-3 ring-status-danger-bg' : 'border-input'}`}
                      />
                    ) : (
                      <span className="block pt-[7px] text-right text-[13px] text-muted-foreground">
                        Not tracked
                      </span>
                    )}
                  </td>
                  <td className={`${cell} pt-[15px] text-center`}>
                    <input
                      type="checkbox"
                      aria-label={`${label} is on sale`}
                      checked={variant.isActive}
                      disabled={readOnly}
                      onChange={(event) => update(variant.id, { isActive: event.target.checked })}
                      className="size-4 accent-accent"
                    />
                  </td>
                  {!readOnly && (
                    <td className={`${cell} pt-[11px]`}>
                      {variant.isNew && variants.length > 1 && (
                        <button
                          type="button"
                          aria-label={`Remove ${label}`}
                          onClick={() => onChange(variants.filter((row) => row.id !== variant.id))}
                          className="rounded-md p-1.5 text-muted-foreground hover:bg-sand hover:text-foreground"
                        >
                          <FaTimes className="size-3" aria-hidden="true" />
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      {!readOnly && (
        <div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onChange([...variants, newVariant()])}
          >
            <FaPlus className="size-3" aria-hidden="true" />
            Add variant
          </Button>
        </div>
      )}
    </EditorCard>
  )
}

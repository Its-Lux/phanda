import type { VariantForm } from '../../lib/productForm'
import { EditorCard } from './EditorCard'

interface InventorySectionProps {
  variants: VariantForm[]
  readOnly: boolean
  onChange: (variants: VariantForm[]) => void
}

/** Which variants count stock. The numbers themselves are in the variants table. */
export function InventorySection({ variants, readOnly, onChange }: InventorySectionProps) {
  return (
    <EditorCard
      id="inventory"
      title="Inventory"
      description="Changing a stock number records an adjustment in the stock history; sales take stock off automatically."
    >
      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-1 text-sm font-semibold">Track stock for</legend>
        {variants.map((variant, index) => (
          <label key={variant.id} className="inline-flex items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={variant.trackInventory}
              disabled={readOnly}
              onChange={(event) =>
                onChange(
                  variants.map((row) =>
                    row.id === variant.id ? { ...row, trackInventory: event.target.checked } : row,
                  ),
                )
              }
              className="size-4 accent-accent"
            />
            {variant.name.trim() || `Variant ${index + 1}`}
            {variant.sku.trim() && <span className="text-muted-foreground">{variant.sku}</span>}
          </label>
        ))}
      </fieldset>
      <p className="text-[13px] text-muted">
        Untracked variants never run out, which suits made-to-order items.
      </p>
    </EditorCard>
  )
}

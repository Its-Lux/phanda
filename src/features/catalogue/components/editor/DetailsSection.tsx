import { useId } from 'react'

import { Input } from '@/shared/ui/Input'
import { Label } from '@/shared/ui/Label'
import { Select } from '@/shared/ui/Select'
import { Textarea } from '@/shared/ui/Textarea'

import { type ProductForm, VAT_RATES } from '../../lib/productForm'
import type { CatalogueCategory } from '../../types'
import { EditorCard } from './EditorCard'

interface DetailsSectionProps {
  form: ProductForm
  categories: CatalogueCategory[]
  readOnly: boolean
  nameError: string | undefined
  onChange: (patch: Partial<ProductForm>) => void
}

export function DetailsSection({
  form,
  categories,
  readOnly,
  nameError,
  onChange,
}: DetailsSectionProps) {
  const id = useId()
  return (
    <EditorCard id="details" title="Details">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={`${id}-name`} required>
          Name
        </Label>
        <Input
          id={`${id}-name`}
          value={form.name}
          maxLength={200}
          readOnly={readOnly}
          error={nameError}
          onChange={(event) => onChange({ name: event.target.value })}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={`${id}-description`}>Description</Label>
        <Textarea
          id={`${id}-description`}
          value={form.description}
          rows={3}
          maxLength={5000}
          readOnly={readOnly}
          onChange={(event) => onChange({ description: event.target.value })}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${id}-category`}>Category</Label>
          <Select
            id={`${id}-category`}
            value={form.categoryId}
            disabled={readOnly}
            options={[
              { value: '', label: 'No category' },
              ...categories.map((category) => ({ value: category.id, label: category.name })),
            ]}
            onChange={(event) => onChange({ categoryId: event.target.value })}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${id}-vat`}>VAT rate</Label>
          <Select
            id={`${id}-vat`}
            value={String(form.taxRateBps)}
            disabled={readOnly}
            options={VAT_RATES.map((rate) => ({ value: String(rate.bps), label: rate.label }))}
            onChange={(event) => onChange({ taxRateBps: Number(event.target.value) })}
          />
        </div>
      </div>
    </EditorCard>
  )
}

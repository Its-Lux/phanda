import { RadioGroup } from '@/shared/ui/Radio'

import type { ProductStatus } from '../../types'
import { EditorCard } from './EditorCard'

interface VisibilitySectionProps {
  status: ProductStatus
  readOnly: boolean
  problem: string | undefined
  onChange: (status: ProductStatus) => void
}

const OPTIONS: { value: ProductStatus; label: string }[] = [
  { value: 'draft', label: 'Draft: only staff can see it' },
  { value: 'active', label: 'Active: shown on the storefront' },
  { value: 'archived', label: 'Archived: hidden, kept for past orders' },
]

export function VisibilitySection({ status, readOnly, problem, onChange }: VisibilitySectionProps) {
  return (
    <EditorCard id="visibility" title="Visibility">
      <RadioGroup
        name="product-status"
        legend="Status"
        value={status}
        options={OPTIONS.map((option) => ({ ...option, disabled: readOnly }))}
        error={problem}
        onChange={(value) => onChange(value as ProductStatus)}
      />
    </EditorCard>
  )
}

import { useCallback } from 'react'

import type { CatalogueCategory, CatalogueSearch, StatusFilter, StockFilter } from '../types'
import { FilterPill } from './FilterPill'
import { SearchField } from './SearchField'

interface CatalogueFiltersProps {
  search: CatalogueSearch
  categories: CatalogueCategory[]
  onChange: (next: CatalogueSearch) => void
}

const STOCK_OPTIONS: { value: StockFilter; label: string }[] = [
  { value: 'any', label: 'Stock: any' },
  { value: 'in', label: 'Stock: in stock' },
  { value: 'low', label: 'Stock: low' },
  { value: 'out', label: 'Stock: out' },
]

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: 'active', label: 'Status: active' },
  { value: 'draft', label: 'Status: draft' },
  { value: 'archived', label: 'Status: archived' },
  { value: 'all', label: 'Status: all' },
]

export function CatalogueFilters({ search, categories, onChange }: CatalogueFiltersProps) {
  const handleQuery = useCallback(
    (q: string) => onChange({ ...search, q: q.trim() ? q : undefined }),
    [onChange, search],
  )

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <SearchField
        label="Search products by name or SKU"
        placeholder="Search name or SKU"
        value={search.q ?? ''}
        onChange={handleQuery}
      />
      <FilterPill
        label="Stock"
        options={STOCK_OPTIONS}
        value={search.stock ?? 'any'}
        onChange={(event) => onChange({ ...search, stock: event.target.value as StockFilter })}
      />
      <FilterPill
        label="Status"
        options={STATUS_OPTIONS}
        value={search.status ?? 'active'}
        onChange={(event) => onChange({ ...search, status: event.target.value as StatusFilter })}
      />
      {categories.length > 0 && (
        <FilterPill
          label="Category"
          options={[
            { value: '', label: 'Category: all' },
            ...categories.map((category) => ({
              value: category.id,
              label: `Category: ${category.name}`,
            })),
          ]}
          value={search.category ?? ''}
          onChange={(event) => onChange({ ...search, category: event.target.value || undefined })}
        />
      )}
    </div>
  )
}

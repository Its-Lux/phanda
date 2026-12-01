import { centsToInput, parseRandToCents } from '@/shared/lib/money'

import type { ProductStatus } from '../types'

/** A product as the editor loads it. */
export interface EditableProduct {
  id: string
  name: string
  slug: string
  description: string | null
  status: ProductStatus
  category_id: string | null
  tax_rate_bps: number
  variants: {
    id: string
    name: string | null
    sku: string
    price_cents: number
    stock_on_hand: number
    track_inventory: boolean
    is_active: boolean
  }[]
}

/** One variant row while editing. Text fields stay text until saved. */
export interface VariantForm {
  /** Stable key; for new rows a client-made id that is also used on insert. */
  id: string
  isNew: boolean
  name: string
  sku: string
  price: string
  stock: string
  trackInventory: boolean
  isActive: boolean
}

export interface ProductForm {
  name: string
  description: string
  categoryId: string
  taxRateBps: number
  status: ProductStatus
  variants: VariantForm[]
}

export type EditorSection = 'details' | 'images' | 'variants' | 'inventory' | 'visibility'

export interface Problem {
  section: EditorSection
  message: string
  /** Set for a problem on one variant row, so the row can show it. */
  variantId?: string
  field?: 'sku' | 'price' | 'stock' | 'name' | 'description'
}

export interface ChecklistItem {
  label: string
  done: boolean
}

export const VAT_RATES = [
  { bps: 1500, label: 'Standard 15%' },
  { bps: 0, label: 'Zero-rated 0%' },
] as const

export function newVariant(): VariantForm {
  return {
    id: crypto.randomUUID(),
    isNew: true,
    name: '',
    sku: '',
    price: '',
    stock: '0',
    trackInventory: true,
    isActive: true,
  }
}

export function emptyForm(): ProductForm {
  return {
    name: '',
    description: '',
    categoryId: '',
    taxRateBps: 1500,
    status: 'draft',
    variants: [newVariant()],
  }
}

export function toForm(product: EditableProduct): ProductForm {
  return {
    name: product.name,
    description: product.description ?? '',
    categoryId: product.category_id ?? '',
    taxRateBps: product.tax_rate_bps,
    status: product.status,
    variants: product.variants.map((variant) => ({
      id: variant.id,
      isNew: false,
      name: variant.name ?? '',
      sku: variant.sku,
      price: centsToInput(variant.price_cents),
      stock: String(variant.stock_on_hand),
      trackInventory: variant.track_inventory,
      isActive: variant.is_active,
    })),
  }
}

/** A whole number of 0 or more, or null. */
export function parseStock(input: string): number | null {
  const trimmed = input.trim()
  if (!/^\d{1,9}$/.test(trimmed)) return null
  return Number(trimmed)
}

/**
 * Problems that stop saving, and the checklist for staying active.
 * `imageCount` is how many images the product has (0 before its first save).
 */
export function validateForm(
  form: ProductForm,
  imageCount = 0,
): {
  problems: Problem[]
  checklist: ChecklistItem[]
} {
  const problems: Problem[] = []

  if (!form.name.trim()) {
    problems.push({ section: 'details', field: 'name', message: 'Give the product a name.' })
  }
  if (form.variants.length === 0) {
    problems.push({ section: 'variants', message: 'Add at least one variant.' })
  }

  // SKUs: required, and unique within the product (case-insensitive, like people read them)
  const seen = new Map<string, VariantForm>()
  for (const variant of form.variants) {
    const sku = variant.sku.trim()
    const label = variant.name.trim() || 'this variant'
    if (!sku) {
      problems.push({
        section: 'variants',
        variantId: variant.id,
        field: 'sku',
        message: `Add a SKU for ${label}.`,
      })
    } else {
      const first = seen.get(sku.toLowerCase())
      if (first) {
        problems.push({
          section: 'variants',
          variantId: variant.id,
          field: 'sku',
          message: `${sku} is already used by ${first.name.trim() || 'another variant'}. Each SKU must be unique in this store.`,
        })
      } else {
        seen.set(sku.toLowerCase(), variant)
      }
    }
    if (parseRandToCents(variant.price) === null) {
      problems.push({
        section: 'variants',
        variantId: variant.id,
        field: 'price',
        message: `Enter a price for ${label}, such as 1043,48.`,
      })
    }
    if (variant.trackInventory && parseStock(variant.stock) === null) {
      problems.push({
        section: 'inventory',
        variantId: variant.id,
        field: 'stock',
        message: `Stock for ${label} must be a whole number, 0 or more.`,
      })
    }
  }

  const activeVariants = form.variants.filter((variant) => variant.isActive)
  const checklist: ChecklistItem[] = [
    { label: 'Name and description', done: Boolean(form.name.trim() && form.description.trim()) },
    { label: 'Cover image', done: imageCount > 0 },
    {
      label: 'Every SKU is unique',
      done: form.variants.length > 0 && !problems.some((problem) => problem.field === 'sku'),
    },
    {
      label: 'Every variant has a price',
      done:
        activeVariants.length > 0 &&
        activeVariants.every((variant) => (parseRandToCents(variant.price) ?? 0) > 0),
    },
  ]

  if (form.status === 'active') {
    for (const item of checklist) {
      if (!item.done) {
        problems.push({
          section: 'visibility',
          message: `To keep this product active: ${item.label.toLowerCase()}. Or set it to Draft.`,
        })
      }
    }
  }

  return { problems, checklist }
}

/** True when the form differs from what was loaded. */
export function isDirty(form: ProductForm, initial: ProductForm): boolean {
  return JSON.stringify(form) !== JSON.stringify(initial)
}

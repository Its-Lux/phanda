import { useQuery } from '@tanstack/react-query'
import { useBlocker, useNavigate } from '@tanstack/react-router'
import { useMemo, useState } from 'react'

import { Badge } from '@/shared/ui/Badge'

import { useSaveProduct } from '../../hooks/useSaveProduct'
import { type EditorSection, type ProductForm, isDirty, validateForm } from '../../lib/productForm'
import { productImagesQuery } from '../../queries/catalogueQueries'
import type { CatalogueCategory } from '../../types'
import { ProductStatusBadge } from '../ProductStatusBadge'
import { ChecklistCard } from './ChecklistCard'
import { DetailsSection } from './DetailsSection'
import { ImagesSection } from './ImagesSection'
import { InventorySection } from './InventorySection'
import { SaveBar } from './SaveBar'
import { SectionNav } from './SectionNav'
import { SummaryCard } from './SummaryCard'
import { VariantsSection } from './VariantsSection'
import { VisibilitySection } from './VisibilitySection'

interface ProductEditorProps {
  storeId: string
  storeSlug: string
  /** Undefined when creating a product. */
  productId?: string
  initial: ProductForm
  categories: CatalogueCategory[]
  readOnly: boolean
}

/**
 * Hi-fi 02, screen E: one long page with a section nav, a checklist rail
 * and a sticky save bar. Problems are shown as you type; saving is blocked
 * until they're fixed.
 */
export function ProductEditor({
  storeId,
  storeSlug,
  productId,
  initial,
  categories,
  readOnly,
}: ProductEditorProps) {
  const navigate = useNavigate()
  const save = useSaveProduct()
  const [form, setForm] = useState(initial)
  const [baseline, setBaseline] = useState(initial)

  // The image count feeds the "Cover image" check. A new product has none yet.
  const images = useQuery({
    ...productImagesQuery(storeId, productId ?? ''),
    enabled: productId !== undefined,
  })
  const imageCount = images.data?.length ?? 0
  const { problems, checklist } = useMemo(() => validateForm(form, imageCount), [form, imageCount])
  const dirty = isDirty(form, baseline)
  const isNew = productId === undefined
  const showSaveBar = !readOnly && (dirty || isNew)
  const withProblems = new Set<EditorSection>(problems.map((problem) => problem.section))

  // Warn before leaving with unsaved changes, inside the app and on reload
  useBlocker({
    shouldBlockFn: () =>
      dirty && !save.isPending && !window.confirm('Leave without saving your changes?'),
    enableBeforeUnload: () => dirty && !save.isPending,
  })

  function patch(next: Partial<ProductForm>) {
    setForm((current) => ({ ...current, ...next }))
  }

  function handleSave() {
    save.mutate(
      { storeId, productId, form },
      {
        onSuccess: (savedId) => {
          // Saved values become the new baseline; new rows are now saved rows
          const saved = {
            ...form,
            variants: form.variants.map((variant) => ({ ...variant, isNew: false })),
          }
          setForm(saved)
          setBaseline(saved)
          if (isNew) {
            void navigate({
              to: '/manage/$storeSlug/catalogue/$productId',
              params: { storeSlug, productId: savedId },
              replace: true,
            })
          }
        },
      },
    )
  }

  const title = form.name.trim() || (isNew ? 'New product' : 'Untitled product')
  const nameProblem = problems.find((problem) => problem.field === 'name')?.message
  const visibilityProblem = problems
    .filter((problem) => problem.section === 'visibility')
    .map((problem) => problem.message)
    .join(' ')

  return (
    <div className="flex min-h-full flex-col">
      <div className="mx-auto grid w-full max-w-7xl gap-7 px-4 py-6 sm:px-8 sm:py-8 lg:grid-cols-[170px_minmax(0,1fr)_260px] lg:items-start">
        <div className="hidden lg:block">
          <SectionNav withProblems={withProblems} />
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <header className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-[28px] leading-tight sm:text-[34px]">{title}</h1>
            {isNew ? (
              <Badge variant="neutral">Not saved</Badge>
            ) : (
              <ProductStatusBadge status={baseline.status} />
            )}
          </header>

          {readOnly && (
            <p
              role="status"
              className="rounded-control bg-status-neutral-bg px-4 py-3 text-sm text-muted"
            >
              View only. All fields are read-only.
            </p>
          )}

          {save.error && (
            <p
              role="alert"
              className="rounded-control bg-status-danger-bg px-4 py-3 text-sm text-status-danger"
            >
              {save.error.message} Nothing you typed is lost; fix it and save again.
            </p>
          )}
          {save.isSuccess && !dirty && (
            <p
              role="status"
              className="rounded-control bg-status-success-bg px-4 py-3 text-sm text-status-success"
            >
              Product saved.
            </p>
          )}

          <DetailsSection
            form={form}
            categories={categories}
            readOnly={readOnly}
            nameError={nameProblem}
            onChange={patch}
          />
          <ImagesSection storeId={storeId} productId={productId} readOnly={readOnly} />
          <VariantsSection
            variants={form.variants}
            taxRateBps={form.taxRateBps}
            readOnly={readOnly}
            problems={problems}
            onChange={(variants) => patch({ variants })}
          />
          <InventorySection
            variants={form.variants}
            readOnly={readOnly}
            onChange={(variants) => patch({ variants })}
          />
          <VisibilitySection
            status={form.status}
            readOnly={readOnly}
            problem={visibilityProblem || undefined}
            onChange={(status) => patch({ status })}
          />
        </div>

        <aside className="flex flex-col gap-4 lg:sticky lg:top-[84px]" aria-label="Product status">
          <SummaryCard variants={form.variants} taxRateBps={form.taxRateBps} />
          <ChecklistCard items={checklist} />
        </aside>
      </div>

      {showSaveBar && (
        <SaveBar
          problemCount={problems.length}
          saving={save.isPending}
          isNew={isNew}
          onDiscard={() => {
            if (isNew) {
              void navigate({ to: '/manage/$storeSlug/catalogue', params: { storeSlug } })
            } else {
              setForm(baseline)
              save.reset()
            }
          }}
          onSave={handleSave}
        />
      )}
    </div>
  )
}

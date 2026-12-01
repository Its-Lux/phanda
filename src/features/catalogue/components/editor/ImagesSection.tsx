import { FaTimes } from 'react-icons/fa'

import { SkeletonLoader } from '@/shared/ui/SkeletonLoader'

import { useProductImages } from '../../hooks/useProductImages'
import { MAX_IMAGES_PER_PRODUCT, moveItem } from '../../lib/imageRules'
import { EditorCard } from './EditorCard'
import { ImageDropZone } from './ImageDropzone'
import { ImageTile } from './ImageTile'

interface ImagesSectionProps {
  storeId: string
  /** Undefined until the product has been saved once. */
  productId: string | undefined
  readOnly: boolean
}

export function ImagesSection({ storeId, productId, readOnly }: ImagesSectionProps) {
  if (!productId) {
    return (
      <EditorCard id="images" title="Images">
        <p className="text-sm text-muted">
          Save the product first, then add images. A draft is fine.
        </p>
      </EditorCard>
    )
  }
  return <SavedProductImages storeId={storeId} productId={productId} readOnly={readOnly} />
}

function SavedProductImages({
  storeId,
  productId,
  readOnly,
}: {
  storeId: string
  productId: string
  readOnly: boolean
}) {
  const { images, uploading, problems, dismissProblems, addFiles, reorder, remove, saveAltText } =
    useProductImages(storeId, productId)
  const list = images.data ?? []
  const busy = reorder.isPending || remove.isPending || uploading.length > 0
  const actionError = reorder.error ?? remove.error ?? saveAltText.error
  const full = list.length + uploading.length >= MAX_IMAGES_PER_PRODUCT

  return (
    <EditorCard
      id="images"
      title="Images"
      description="Changes to images save straight away. Large photos are resized for you."
    >
      {!readOnly && (
        <ImageDropZone disabled={full || busy} onFiles={(files) => void addFiles(files)} />
      )}

      {problems.length > 0 && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-control bg-status-danger-bg px-4 py-3 text-sm text-status-danger"
        >
          <ul className="flex flex-1 flex-col gap-1">
            {problems.map((problem) => (
              <li key={problem}>{problem}</li>
            ))}
          </ul>
          <button
            type="button"
            onClick={dismissProblems}
            aria-label="Dismiss upload problems"
            className="rounded-md p-1 hover:bg-white/40"
          >
            <FaTimes className="size-3" aria-hidden="true" />
          </button>
        </div>
      )}
      {actionError && (
        <p
          role="alert"
          className="rounded-control bg-status-danger-bg px-4 py-3 text-sm text-status-danger"
        >
          {actionError.message}
        </p>
      )}

      {images.isPending ? (
        <SkeletonLoader heights={[120]} label="Loading images" />
      ) : images.error ? (
        <p role="alert" className="text-sm text-status-danger">
          Couldn&apos;t load images. {images.error.message}
        </p>
      ) : list.length === 0 && uploading.length === 0 ? (
        <p className="text-sm text-muted">
          No images yet. The first one you add becomes the cover.
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {list.map((image, index) => (
            <ImageTile
              key={image.id}
              image={image}
              index={index}
              count={list.length}
              readOnly={readOnly}
              busy={busy}
              onMove={(from, to) => reorder.mutate(moveItem(list, from, to))}
              onRemove={() => remove.mutate(image)}
              onAltText={(altText) => saveAltText.mutate({ id: image.id, altText })}
            />
          ))}
          {uploading.map((item) => (
            <li
              key={item.key}
              className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-dashed p-2 text-center"
            >
              <span
                className="size-6 animate-spin rounded-full border-2 border-current border-t-transparent text-muted"
                aria-hidden="true"
              />
              <span className="line-clamp-2 break-all text-[12px] text-muted">{item.name}</span>
            </li>
          ))}
        </ul>
      )}

      {list.length > 1 && !readOnly && (
        <p className="text-[13px] text-muted">
          Drag to reorder, or use the arrows. The first image is the cover.
        </p>
      )}
      <p className="sr-only" aria-live="polite">
        {uploading.length > 0
          ? `Uploading ${uploading.length} image${uploading.length === 1 ? '' : 's'}`
          : ''}
      </p>
    </EditorCard>
  )
}

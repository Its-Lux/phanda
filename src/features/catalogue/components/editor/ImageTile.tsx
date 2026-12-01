import { type DragEvent, useId, useState } from 'react'
import { FaArrowLeft, FaArrowRight, FaTrashAlt } from 'react-icons/fa'

import { catalogueImageUrl } from '@/shared/lib/supabase'

import type { ProductImage } from '../../api/productImagesApi'

interface ImageTileProps {
  image: ProductImage
  index: number
  count: number
  readOnly: boolean
  busy: boolean
  onMove: (from: number, to: number) => void
  onRemove: () => void
  onAltText: (altText: string) => void
}

const iconButton =
  'rounded-md p-1.5 text-muted hover:bg-sand hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40'

/**
 * One image. Drag to reorder with a mouse, or use the arrow buttons with a
 * keyboard or on a phone. The first image is the cover.
 */
export function ImageTile({
  image,
  index,
  count,
  readOnly,
  busy,
  onMove,
  onRemove,
  onAltText,
}: ImageTileProps) {
  const altId = useId()
  const [alt, setAlt] = useState(image.alt_text ?? '')
  const isCover = index === 0
  const position = `image ${index + 1} of ${count}`

  return (
    <li
      draggable={!readOnly && !busy}
      onDragStart={(event: DragEvent<HTMLLIElement>) => {
        event.dataTransfer.setData('text/x-image-index', String(index))
        event.dataTransfer.effectAllowed = 'move'
      }}
      onDragOver={(event) => {
        if (event.dataTransfer.types.includes('text/x-image-index')) event.preventDefault()
      }}
      onDrop={(event) => {
        const from = Number(event.dataTransfer.getData('text/x-image-index'))
        if (Number.isInteger(from)) {
          event.preventDefault()
          onMove(from, index)
        }
      }}
      className="flex flex-col gap-2 rounded-xl border border-border bg-background p-2"
    >
      <div className="relative aspect-square overflow-hidden rounded-lg bg-well">
        <img
          src={catalogueImageUrl(image.storage_path)}
          alt={alt || `Product ${position}`}
          width={image.width ?? undefined}
          height={image.height ?? undefined}
          loading="lazy"
          className="size-full object-cover"
        />
        {isCover && (
          <span className="absolute left-1.5 top-1.5 rounded-full bg-foreground px-2 py-0.5 text-[11px] font-semibold text-background">
            Cover
          </span>
        )}
      </div>
      <label htmlFor={altId} className="sr-only">
        Description of {position}, for screen readers
      </label>
      <input
        id={altId}
        value={alt}
        placeholder="Describe the image"
        readOnly={readOnly}
        maxLength={200}
        onChange={(event) => setAlt(event.target.value)}
        onBlur={() => {
          if (alt.trim() !== (image.alt_text ?? '')) onAltText(alt)
        }}
        className="h-8 rounded-md border border-input bg-surface px-2 text-[12.5px] read-only:border-transparent read-only:bg-transparent"
      />
      {!readOnly && (
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            className={iconButton}
            disabled={busy || index === 0}
            onClick={() => onMove(index, index - 1)}
            aria-label={`Move ${position} earlier`}
          >
            <FaArrowLeft className="size-3" aria-hidden="true" />
          </button>
          <button
            type="button"
            className={iconButton}
            disabled={busy || index === count - 1}
            onClick={() => onMove(index, index + 1)}
            aria-label={`Move ${position} later`}
          >
            <FaArrowRight className="size-3" aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${iconButton} ml-auto hover:text-status-danger`}
            disabled={busy}
            onClick={onRemove}
            aria-label={`Remove ${position}`}
          >
            <FaTrashAlt className="size-3" aria-hidden="true" />
          </button>
        </div>
      )}
    </li>
  )
}

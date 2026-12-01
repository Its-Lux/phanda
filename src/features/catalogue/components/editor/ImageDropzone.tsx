import { type DragEvent, useId, useState } from 'react'
import { FaCloudUploadAlt } from 'react-icons/fa'

import { ACCEPT_ATTRIBUTE } from '../../lib/imageRules'

interface ImageDropZoneProps {
  disabled: boolean
  onFiles: (files: File[]) => void
}

/** Drop images here, or use the browse button (which is a real file input). */
export function ImageDropZone({ disabled, onFiles }: ImageDropZoneProps) {
  const inputId = useId()
  const hintId = useId()
  const [over, setOver] = useState(false)

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setOver(false)
    if (!disabled) onFiles(Array.from(event.dataTransfer.files))
  }

  return (
    <div
      onDragOver={(event) => {
        if (disabled || !event.dataTransfer.types.includes('Files')) return
        event.preventDefault()
        setOver(true)
      }}
      onDragLeave={() => setOver(false)}
      onDrop={handleDrop}
      className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors ${
        over ? 'border-accent bg-accent-subtle' : 'border-border-dashed bg-background'
      } ${disabled ? 'opacity-60' : ''}`}
    >
      <FaCloudUploadAlt className="size-6 text-muted-foreground" aria-hidden="true" />
      <p className="text-sm font-semibold">
        Drop images or{' '}
        <label
          htmlFor={inputId}
          className={`text-accent underline underline-offset-4 ${disabled ? '' : 'cursor-pointer'}`}
        >
          browse
        </label>
      </p>
      <p id={hintId} className="text-[13px] text-muted">
        JPEG, PNG, WebP or AVIF &middot; up to 5 MB
      </p>
      <input
        id={inputId}
        type="file"
        multiple
        accept={ACCEPT_ATTRIBUTE}
        disabled={disabled}
        aria-describedby={hintId}
        className="sr-only"
        onChange={(event) => {
          onFiles(Array.from(event.target.files ?? []))
          // Allow picking the same file again after removing it
          event.target.value = ''
        }}
      />
    </div>
  )
}

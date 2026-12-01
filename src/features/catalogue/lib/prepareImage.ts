/** The longest side after resizing. Large enough for a zoomed product photo. */
const MAX_EDGE = 1600
const WEBP_QUALITY = 0.85

export interface PreparedImage {
  blob: Blob
  contentType: string
  extension: string
  width: number
  height: number
}

const EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
}

/**
 * Shrinks a photo to at most 1600 px and re-encodes it as WebP, which
 * usually turns a 4 MB phone photo into a few hundred KB, so the storefront
 * loads faster. Browsers that can't encode WebP (or a result that isn't
 * smaller) keep the original file. Phone photo orientation is respected.
 */
export async function prepareImage(file: File): Promise<PreparedImage> {
  let bitmap: ImageBitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    throw new Error(`${file.name} couldn't be read. It may be damaged; try exporting it again.`)
  }
  const original = { width: bitmap.width, height: bitmap.height }
  const scale = Math.min(1, MAX_EDGE / Math.max(original.width, original.height))
  const width = Math.max(1, Math.round(original.width * scale))
  const height = Math.max(1, Math.round(original.height * scale))

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  const keepOriginal = (): PreparedImage => ({
    blob: file,
    contentType: file.type,
    extension: EXTENSIONS[file.type] ?? 'jpg',
    ...original,
  })
  if (!context) {
    bitmap.close()
    return keepOriginal()
  }
  context.drawImage(bitmap, 0, 0, width, height)
  bitmap.close()

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/webp', WEBP_QUALITY),
  )
  if (blob && blob.type === 'image/webp' && blob.size < file.size) {
    return { blob, contentType: 'image/webp', extension: 'webp', width, height }
  }
  return keepOriginal()
}

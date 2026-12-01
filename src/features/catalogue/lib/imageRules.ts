/**
 * The catalogue bucket's rules, checked before uploading so people get a
 * clear reason straight away. Supabase enforces the same rules on upload.
 */
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024
export const MAX_IMAGES_PER_PRODUCT = 12
export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'] as const
export const ACCEPT_ATTRIBUTE = ACCEPTED_IMAGE_TYPES.join(',')

/** 7549747 -> "7.2 MB" */
export function formatMegabytes(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function extensionOf(name: string): string {
  const dot = name.lastIndexOf('.')
  return dot === -1 ? '' : name.slice(dot + 1).toUpperCase()
}

/** Why a file can't be uploaded, in the design's wording, or null if it can. */
export function rejectReason(file: Pick<File, 'name' | 'type' | 'size'>): string | null {
  if (!(ACCEPTED_IMAGE_TYPES as readonly string[]).includes(file.type)) {
    const kind = extensionOf(file.name) || 'This file type'
    return `${file.name} wasn't uploaded. ${kind} isn't supported, so export it as JPEG or WebP.`
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return `${file.name} is ${formatMegabytes(file.size)}, which is over the 5 MB limit.`
  }
  return null
}

/** Splits picked files into ones to upload and reasons for the rest. */
export function sortFiles(
  files: File[],
  existingCount: number,
): { accepted: File[]; rejected: string[] } {
  const accepted: File[] = []
  const rejected: string[] = []
  for (const file of files) {
    const reason = rejectReason(file)
    if (reason) rejected.push(reason)
    else if (existingCount + accepted.length >= MAX_IMAGES_PER_PRODUCT) {
      rejected.push(
        `${file.name} wasn't uploaded. A product can have up to ${MAX_IMAGES_PER_PRODUCT} images.`,
      )
    } else accepted.push(file)
  }
  return { accepted, rejected }
}

/** Moves one item to a new position, returning a new array. */
export function moveItem<T>(items: T[], from: number, to: number): T[] {
  if (from === to || from < 0 || to < 0 || from >= items.length || to >= items.length) {
    return items
  }
  const next = [...items]
  const [moved] = next.splice(from, 1)
  if (moved !== undefined) next.splice(to, 0, moved)
  return next
}

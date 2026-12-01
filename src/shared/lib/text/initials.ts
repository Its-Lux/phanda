/** "Hair by Sane" -> "HS", "sane@example.com" -> "SA", "" -> "?" */
export function initials(value: string): string {
  const source = value.includes('@') ? (value.split('@')[0] ?? '') : value
  const words = source
    .split(/[\s._-]+/)
    .filter((word) => word.length > 0 && word.toLowerCase() !== 'by')
  if (words.length === 0) return '?'
  if (words.length === 1) return (words[0] ?? '').slice(0, 2).toUpperCase()
  return `${words[0]?.[0] ?? ''}${words[words.length - 1]?.[0] ?? ''}`.toUpperCase()
}

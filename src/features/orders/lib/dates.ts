const dateTime = new Intl.DateTimeFormat('en-ZA', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})
const dateOnly = new Intl.DateTimeFormat('en-ZA', { day: 'numeric', month: 'short' })
const timeOnly = new Intl.DateTimeFormat('en-ZA', { hour: '2-digit', minute: '2-digit' })

/** "27 Oct, 08:14" */
export function formatDateTime(iso: string): string {
  return dateTime.format(new Date(iso))
}

/** "Today 08:14", "Yesterday" or "25 Oct", as in the design's list. */
export function formatShortDate(iso: string, now: Date = new Date()): string {
  const date = new Date(iso)
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const day = 24 * 60 * 60 * 1000
  if (date.getTime() >= startOfToday) return `Today ${timeOnly.format(date)}`
  if (date.getTime() >= startOfToday - day) return 'Yesterday'
  return dateOnly.format(date)
}

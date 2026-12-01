/**
 * Month boundaries in the store's timezone, as exact instants, so an
 * invoice issued at 00:30 on 1 November in Johannesburg counts in November.
 */

/** Minutes the timezone is ahead of UTC at a given instant (Johannesburg: 120). */
function offsetMinutes(instant: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).formatToParts(instant)
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0)
  const asUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour') % 24, get('minute'))
  return Math.round((asUtc - instant.getTime()) / 60_000)
}

/** Midnight at the start of a calendar date in a timezone, as a UTC ISO string. */
export function startOfDayInZone(isoDate: string, timeZone: string): string {
  const guess = new Date(`${isoDate}T00:00:00Z`)
  const shifted = new Date(guess.getTime() - offsetMinutes(guess, timeZone) * 60_000)
  return shifted.toISOString()
}

/** The first instant of a month and of the next one: "2026-10" in Johannesburg. */
export function monthBounds(month: string, timeZone: string): { from: string; to: string } {
  const [year = 2000, monthNumber = 1] = month.split('-').map(Number)
  const next =
    monthNumber === 12 ? `${year + 1}-01` : `${year}-${String(monthNumber + 1).padStart(2, '0')}`
  return {
    from: startOfDayInZone(`${month}-01`, timeZone),
    to: startOfDayInZone(`${next}-01`, timeZone),
  }
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

/** The current month and the 11 before it, newest first, for the month filter. */
export function recentMonths(today: string): { value: string; label: string }[] {
  let [year = 2000, month = 1] = today.split('-').map(Number)
  const options: { value: string; label: string }[] = []
  for (let i = 0; i < 12; i += 1) {
    options.push({
      value: `${year}-${String(month).padStart(2, '0')}`,
      label: `${MONTHS[month - 1]} ${year}`,
    })
    month -= 1
    if (month === 0) {
      month = 12
      year -= 1
    }
  }
  return options
}

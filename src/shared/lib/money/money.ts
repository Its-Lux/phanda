/**
 * Money is stored as integer cents and VAT as basis points (1500 = 15%),
 * the same as the database. These helpers never use floating point for
 * stored values; only the final display string is formatted.
 */

const ZAR = new Intl.NumberFormat('en-ZA', {
  style: 'currency',
  currency: 'ZAR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/** 104348 -> "R 1 043,48" (South African format). */
export function formatCents(cents: number): string {
  return ZAR.format(cents / 100)
}

/**
 * VAT on an excl. VAT amount, rounded to the cent the same way the
 * database's place_order does: round(price * bps / 10000), halves up.
 */
export function vatCents(exclCents: number, taxRateBps: number): number {
  return Math.round((exclCents * taxRateBps) / 10_000)
}

/** The incl. VAT amount a customer pays for an excl. VAT price. */
export function inclVatCents(exclCents: number, taxRateBps: number): number {
  return exclCents + vatCents(exclCents, taxRateBps)
}

/** "R 200,00" for one price, "R 200,00 - 340,00" (with an en dash) for a range. */
export function formatCentsRange(minCents: number, maxCents: number): string {
  if (minCents === maxCents) return formatCents(minCents)
  const max = formatCents(maxCents).replace(/^R\s*/, '')
  return `${formatCents(minCents)} \u2013 ${max}`
}

/**
 * Reads a rand amount typed by a person into cents, or null if it isn't one.
 * Accepts "1043.48", "1 043,48", "R 1 043,48" and "1043". A comma or dot
 * followed by one or two digits at the end is the decimal separator.
 */
export function parseRandToCents(input: string): number | null {
  const cleaned = input.replace(/[\sR\u00a0]/gi, '')
  if (cleaned === '') return null
  const match = /^(\d+(?:[.,]\d{3})*|\d+)(?:[.,](\d{1,2}))?$/.exec(cleaned)
  if (!match?.[1]) return null
  const whole = Number(match[1].replace(/[.,]/g, ''))
  const fraction = Number((match[2] ?? '0').padEnd(2, '0'))
  const cents = whole * 100 + fraction
  return Number.isSafeInteger(cents) ? cents : null
}

/** 104348 -> "1043,48", for filling an editable price field. */
export function centsToInput(cents: number): string {
  return (cents / 100).toFixed(2).replace('.', ',')
}

/**
 * WCAG 2 contrast helpers, used to pick a readable text colour for a
 * store's own accent: "white text on this yellow is only 2.1:1, so we use
 * dark text instead".
 */

const HEX = /^#?([0-9a-f]{6})$/i

/** Parses #RRGGBB (with or without #). Returns null for anything else. */
export function parseHex(value: string): [number, number, number] | null {
  const match = HEX.exec(value.trim())
  if (!match?.[1]) return null
  const n = Number.parseInt(match[1], 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function channel(value: number): number {
  const c = value / 255
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

export function relativeLuminance(rgb: [number, number, number]): number {
  return 0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2])
}

/** Contrast ratio between two #RRGGBB colours, from 1 to 21. */
export function contrastRatio(a: string, b: string): number {
  const ra = parseHex(a)
  const rb = parseHex(b)
  if (!ra || !rb) return 1
  const [hi, lo] = [relativeLuminance(ra), relativeLuminance(rb)].sort((x, y) => y - x) as [
    number,
    number,
  ]
  return (hi + 0.05) / (lo + 0.05)
}

export const LIGHT_TEXT = '#ffffff'
export const DARK_TEXT = '#2a211c'
const AA_NORMAL_TEXT = 4.5

/** White text when it passes AA on the background, otherwise the darker of the two. */
export function readableTextOn(background: string): string {
  if (contrastRatio(LIGHT_TEXT, background) >= AA_NORMAL_TEXT) return LIGHT_TEXT
  return contrastRatio(DARK_TEXT, background) >= contrastRatio(LIGHT_TEXT, background)
    ? DARK_TEXT
    : LIGHT_TEXT
}

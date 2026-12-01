import type { CSSProperties } from 'react'

import { parseHex, readableTextOn } from './contrast'

/** The default store accent (berry) when a store hasn't chosen one. */
export const DEFAULT_STORE_ACCENT = '#8a3b5c'

/**
 * Inline style that sets the store's accent and its readable text colour,
 * for any element using bg-store / text-store-foreground inside it.
 */
export function storeAccentStyle(accent: string | null | undefined): CSSProperties {
  const colour = accent && parseHex(accent) ? accent : DEFAULT_STORE_ACCENT
  return {
    '--store-accent': colour,
    '--store-accent-foreground': readableTextOn(colour),
  } as CSSProperties
}

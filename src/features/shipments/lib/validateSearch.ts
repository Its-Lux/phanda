import type { ShipmentsSearch, ShipmentsTab } from '../types'

const TABS: readonly ShipmentsTab[] = ['to-ship', 'in-transit', 'delivered', 'drafts']

export function validateShipmentsSearch(search: Record<string, unknown>): ShipmentsSearch {
  const result: ShipmentsSearch = {}
  if (typeof search.tab === 'string' && (TABS as readonly string[]).includes(search.tab)) {
    if (search.tab !== 'to-ship') result.tab = search.tab as ShipmentsTab
  }
  if (typeof search.order === 'string' && /^[0-9a-f-]{36}$/i.test(search.order)) {
    result.order = search.order
  }
  return result
}

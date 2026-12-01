import { Link } from '@tanstack/react-router'

import type { ShipmentsTab } from '../types'

interface ShipmentsTabsProps {
  storeSlug: string
  current: ShipmentsTab
  counts: Partial<Record<ShipmentsTab, number>>
}

const TABS: { id: ShipmentsTab; label: string }[] = [
  { id: 'to-ship', label: 'To ship' },
  { id: 'in-transit', label: 'In transit' },
  { id: 'delivered', label: 'Delivered' },
  { id: 'drafts', label: 'Drafts' },
]

/** Real links, so each tab has its own address and the back button works. */
export function ShipmentsTabs({ storeSlug, current, counts }: ShipmentsTabsProps) {
  return (
    <nav
      aria-label="Shipment lists"
      className="flex flex-wrap gap-1 border-b border-border text-sm font-semibold"
    >
      {TABS.map((tab) => {
        const active = tab.id === current
        const count = counts[tab.id]
        return (
          <Link
            key={tab.id}
            to="/manage/$storeSlug/shipments"
            params={{ storeSlug }}
            search={tab.id === 'to-ship' ? {} : { tab: tab.id }}
            aria-current={active ? 'page' : undefined}
            className={`-mb-px border-b-2 px-3 pb-2.5 pt-2 no-underline ${
              active
                ? 'border-accent text-accent-hover'
                : 'border-transparent text-muted hover:text-foreground'
            }`}
          >
            {tab.label}
            {count !== undefined && count > 0 && <span className="money ml-1.5">{count}</span>}
          </Link>
        )
      })}
    </nav>
  )
}

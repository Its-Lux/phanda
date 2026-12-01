import { Link } from '@tanstack/react-router'

import type { FinanceTab } from '../types'

interface FinanceTabsProps {
  storeSlug: string
  current: FinanceTab
  refundsCount: number | undefined
}

const TABS: { id: FinanceTab; label: string; ready: boolean }[] = [
  { id: 'invoices', label: 'Invoices', ready: true },
  { id: 'credit-notes', label: 'Credit notes', ready: false },
  { id: 'returns', label: 'Returns', ready: false },
  { id: 'refunds', label: 'Refunds due', ready: true },
]

/** Real links per tab. Credit notes and Returns arrive in the next steps. */
export function FinanceTabs({ storeSlug, current, refundsCount }: FinanceTabsProps) {
  return (
    <nav
      aria-label="Finance sections"
      className="flex flex-wrap gap-1 border-b border-border text-sm font-semibold"
    >
      {TABS.map((tab) => {
        const active = tab.id === current
        const label = (
          <>
            {tab.label}
            {tab.id === 'refunds' && refundsCount !== undefined && refundsCount > 0 && (
              <span className="money ml-1.5 rounded-full bg-status-refunded-bg px-1.5 text-[12px] text-status-refunded">
                {refundsCount}
              </span>
            )}
          </>
        )
        if (!tab.ready) {
          return (
            <span
              key={tab.id}
              className="px-3 pb-2.5 pt-2 text-muted-foreground"
              title="Coming soon"
            >
              {label}
            </span>
          )
        }
        return (
          <Link
            key={tab.id}
            to="/manage/$storeSlug/finance"
            params={{ storeSlug }}
            search={tab.id === 'invoices' ? {} : { tab: tab.id }}
            className={`-mb-px border-b-2 px-3 pb-2.5 pt-2 no-underline ${
              active
                ? 'border-accent text-accent-hover'
                : 'border-transparent text-muted hover:text-foreground'
            }`}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}

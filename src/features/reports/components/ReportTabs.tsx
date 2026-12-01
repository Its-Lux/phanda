import { Link } from '@tanstack/react-router'

import type { ReportTab, ReportsSearch } from '../types'

interface ReportTabsProps {
  storeSlug: string
  search: ReportsSearch
  current: ReportTab
  showVat: boolean
}

/** Sales summary, VAT and Top items. Changing tab keeps the chosen dates. */
export function ReportTabs({ storeSlug, search, current, showVat }: ReportTabsProps) {
  const tabs: { id: ReportTab; label: string }[] = [
    { id: 'sales', label: 'Sales summary' },
    ...(showVat ? [{ id: 'vat' as const, label: 'VAT' }] : []),
    { id: 'items', label: 'Top items' },
  ]
  return (
    <nav
      aria-label="Reports"
      className="flex flex-wrap gap-1 border-b border-border text-sm font-semibold"
    >
      {tabs.map((tab) => (
        <Link
          key={tab.id}
          to="/manage/$storeSlug/reports"
          params={{ storeSlug }}
          search={{ ...search, tab: tab.id === 'sales' ? undefined : tab.id }}
          className={`-mb-px border-b-2 px-3 pb-2.5 pt-2 no-underline ${
            tab.id === current
              ? 'border-accent text-accent-hover'
              : 'border-transparent text-muted hover:text-foreground'
          }`}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  )
}

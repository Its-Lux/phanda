import { useState } from 'react'
import { FaEllipsisH } from 'react-icons/fa'

import { Modal } from '@/shared/ui/Modal'

import { type ManageNavGroup, type ManageNavItem, itemHref } from './manageNav'
import { ShellLink } from './ShellLink'
import { SoonTag } from './SoonTag'

interface ManageBottomTabsProps {
  groups: ManageNavGroup[]
  active: ManageNavItem | undefined
  storeSlug: string
}

const tabBase =
  'flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-[11px] font-semibold'

/**
 * Below 1024 px: the four most-used areas as tabs, everything else under
 * More. Tabs for pages a role can't open are dropped and the rest close up.
 */
export function ManageBottomTabs({ groups, active, storeSlug }: ManageBottomTabsProps) {
  const [moreOpen, setMoreOpen] = useState(false)
  const allItems = groups.flatMap((group) => group.items)
  const tabs = allItems.filter((item) => item.mobileTab)
  const moreGroups = groups
    .map((group) => ({ ...group, items: group.items.filter((item) => !item.mobileTab) }))
    .filter((group) => group.items.length > 0)
  const moreIsActive = active !== undefined && !active.mobileTab

  return (
    <>
      <nav
        aria-label="Store"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface pb-[env(safe-area-inset-bottom,0px)] lg:hidden"
      >
        <ul className="mx-auto flex max-w-xl">
          {tabs.map((item) => {
            const href = itemHref(item, storeSlug)
            const isActive = active?.id === item.id
            const Icon = item.icon
            const content = (
              <>
                <Icon className="size-5" aria-hidden="true" />
                <span>{item.label === 'Products & services' ? 'Catalogue' : item.label}</span>
              </>
            )
            return (
              <li key={item.id} className="flex flex-1">
                {href ? (
                  <ShellLink
                    href={href}
                    current={isActive}
                    className={`${tabBase} ${isActive ? 'text-accent' : 'text-muted'}`}
                  >
                    {content}
                  </ShellLink>
                ) : (
                  <span
                    className={`${tabBase} text-muted-foreground opacity-60`}
                    aria-disabled="true"
                    title={`${item.label} is coming soon`}
                  >
                    {content}
                  </span>
                )}
              </li>
            )
          })}
          {moreGroups.length > 0 && (
            <li className="flex flex-1">
              <button
                type="button"
                onClick={() => setMoreOpen(true)}
                aria-haspopup="dialog"
                className={`${tabBase} ${moreIsActive ? 'text-accent' : 'text-muted'}`}
              >
                <FaEllipsisH className="size-5" aria-hidden="true" />
                <span>More</span>
              </button>
            </li>
          )}
        </ul>
      </nav>

      <Modal open={moreOpen} onClose={() => setMoreOpen(false)} title="More" size="sm">
        <nav aria-label="More pages" className="flex flex-col gap-4">
          {moreGroups.map((group) => (
            <div key={group.label}>
              <p className="eyebrow pb-2">{group.label}</p>
              <ul className="flex flex-col gap-0.5">
                {group.items.map((item) => {
                  const href = itemHref(item, storeSlug)
                  const Icon = item.icon
                  const rowClass =
                    'flex min-h-11 items-center gap-3 rounded-control px-3 text-[15px] font-medium'
                  return (
                    <li key={item.id}>
                      {href ? (
                        <ShellLink
                          href={href}
                          current={active?.id === item.id}
                          onNavigate={() => setMoreOpen(false)}
                          className={`${rowClass} text-foreground hover:bg-sand`}
                        >
                          <Icon className="size-4 text-muted" aria-hidden="true" />
                          {item.label}
                        </ShellLink>
                      ) : (
                        <span className={`${rowClass} text-muted-foreground`}>
                          <Icon className="size-4" aria-hidden="true" />
                          {item.label}
                          <SoonTag />
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>
      </Modal>
    </>
  )
}

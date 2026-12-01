import { type ManageNavGroup, type ManageNavItem, itemHref } from './manageNav'
import { ShellLink } from './ShellLink'
import { SoonTag } from './SoonTag'

interface ManageSidebarProps {
  groups: ManageNavGroup[]
  active: ManageNavItem | undefined
  storeSlug: string
}

const itemBase =
  'flex h-[38px] items-center gap-2 rounded-[9px] px-3 text-[14.5px] transition-colors'

/** Desktop sidebar (1024 px and up): the menu grouped by job. */
export function ManageSidebar({ groups, active, storeSlug }: ManageSidebarProps) {
  return (
    <aside className="hidden w-[232px] shrink-0 border-r border-border bg-sand lg:block">
      <nav aria-label="Store" className="sticky top-0 flex flex-col gap-0.5 px-3.5 py-[22px]">
        {groups.map((group, index) => (
          <div key={group.label} role="group" aria-labelledby={`nav-group-${group.label}`}>
            <span
              id={`nav-group-${group.label}`}
              className={`eyebrow block px-3 pb-2 ${index === 0 ? '' : 'pt-[18px]'}`}
            >
              {group.label}
            </span>
            <ul className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const href = itemHref(item, storeSlug)
                const isActive = active?.id === item.id
                return (
                  <li key={item.id}>
                    {href ? (
                      <ShellLink
                        href={href}
                        current={isActive}
                        className={`${itemBase} ${
                          isActive
                            ? 'bg-surface font-semibold text-accent-hover shadow-nav-active'
                            : 'font-medium text-foreground-soft hover:bg-surface/60'
                        }`}
                      >
                        {item.label}
                      </ShellLink>
                    ) : (
                      <span className={`${itemBase} font-medium text-muted-foreground`}>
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
    </aside>
  )
}

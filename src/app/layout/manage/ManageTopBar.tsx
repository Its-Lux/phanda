import { ROLE_LABELS, type StoreRole, type StoreSummary } from '@/features/stores'
import { ThemeToggle } from '@/shared/ui/ThemeToggle'

import { StoreSwitcher } from './StoreSwitcher'
import { UserMenu } from './UserMenu'

interface ManageTopBarProps {
  store: Pick<StoreSummary, 'id' | 'name' | 'slug'>
  role: StoreRole
  userId: string
  email: string
  pageTitle: string | undefined
}

/** The teal bar across the top of the staff area. It stays teal in every store. */
export function ManageTopBar({ store, role, userId, email, pageTitle }: ManageTopBarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[60px] shrink-0 items-center gap-3.5 bg-accent px-3 text-accent-foreground sm:px-5">
      <StoreSwitcher store={store} userId={userId} />
      {pageTitle && (
        <span className="hidden text-sm font-medium text-accent-foreground-muted md:inline">
          / {pageTitle}
        </span>
      )}
      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <span className="hidden h-[26px] items-center rounded-full border border-white/35 px-2.5 text-[12.5px] font-semibold sm:inline-flex">
          {ROLE_LABELS[role]}
        </span>
        <ThemeToggle tone="onAccent" />
        <UserMenu email={email} storeSlug={store.slug} />
      </div>
    </header>
  )
}

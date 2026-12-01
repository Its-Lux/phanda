import { useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { FaCheck, FaChevronDown } from 'react-icons/fa'

import { myMembershipsQuery, ROLE_LABELS, type StoreSummary } from '@/features/stores'
import { Avatar } from '@/shared/ui/Avatar'
import { DropdownMenuItem } from '@/shared/ui/DropdownMenu/DropdownMenuItem'
import { DropdownMenuRoot } from '@/shared/ui/DropdownMenu/DropdownMenuRoot'

interface StoreSwitcherProps {
  store: Pick<StoreSummary, 'id' | 'name' | 'slug'>
  userId: string
}

/** The store name in the top bar. Opens a list of every store you work in. */
export function StoreSwitcher({ store, userId }: StoreSwitcherProps) {
  const navigate = useNavigate()
  const memberships = useQuery(myMembershipsQuery(userId))

  return (
    <DropdownMenuRoot
      triggerLabel={`${store.name}, switch store`}
      triggerClassName="flex h-[38px] min-w-0 items-center gap-2.5 rounded-control border border-white/20 bg-white/10 pl-1.5 pr-2.5 text-accent-foreground transition-colors hover:bg-white/20"
      menuClassName="w-72"
      label={
        <>
          <Avatar name={store.name} size={28} tone="surface" shape="square" />
          <span className="truncate text-[14.5px] font-semibold">{store.name}</span>
          <FaChevronDown className="size-3 shrink-0 opacity-80" aria-hidden="true" />
        </>
      }
    >
      <p className="eyebrow px-3 pb-1.5 pt-2">Your stores</p>
      {memberships.isPending ? (
        <DropdownMenuItem onSelect={() => {}} disabled>
          Loading your stores...
        </DropdownMenuItem>
      ) : memberships.error ? (
        <DropdownMenuItem onSelect={() => void memberships.refetch()}>
          Couldn&apos;t load your stores. Try again
        </DropdownMenuItem>
      ) : (
        memberships.data.map(({ role, store: option }) => {
          const isCurrent = option.id === store.id
          return (
            <DropdownMenuItem
              key={option.id}
              onSelect={() => {
                if (!isCurrent) {
                  void navigate({ to: '/manage/$storeSlug', params: { storeSlug: option.slug } })
                }
              }}
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">{option.name}</span>
                <span className="block text-xs text-muted-foreground">
                  {ROLE_LABELS[role]}
                  {!option.is_active && ', deactivated'}
                </span>
              </span>
              {isCurrent && (
                <FaCheck className="size-3.5 shrink-0 text-accent" aria-label="Current store" />
              )}
            </DropdownMenuItem>
          )
        })
      )}
      <div className="my-1 border-t border-border" role="separator" />
      <DropdownMenuItem onSelect={() => void navigate({ to: '/account' })}>
        All your stores
      </DropdownMenuItem>
    </DropdownMenuRoot>
  )
}

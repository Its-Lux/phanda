import { useNavigate } from '@tanstack/react-router'

import { useSignOut } from '@/features/auth'
import { Avatar } from '@/shared/ui/Avatar'
import { DropdownMenuItem } from '@/shared/ui/DropdownMenu/DropdownMenuItem'
import { DropdownMenuRoot } from '@/shared/ui/DropdownMenu/DropdownMenuRoot'

interface UserMenuProps {
  email: string
  storeSlug: string
}

/** The signed-in person's avatar, with account links and sign out. */
export function UserMenu({ email, storeSlug }: UserMenuProps) {
  const navigate = useNavigate()
  const signOut = useSignOut()

  return (
    <DropdownMenuRoot
      align="end"
      triggerLabel={`Account menu for ${email}`}
      triggerClassName="flex rounded-full"
      menuClassName="w-60"
      label={<Avatar name={email} size={34} tone="store" />}
    >
      <p className="truncate px-3 pb-1.5 pt-2 text-xs text-muted-foreground">{email}</p>
      <DropdownMenuItem onSelect={() => void navigate({ to: '/account' })}>
        Your account
      </DropdownMenuItem>
      <DropdownMenuItem
        onSelect={() => void navigate({ to: '/s/$storeSlug', params: { storeSlug } })}
      >
        View storefront
      </DropdownMenuItem>
      <div className="my-1 border-t border-border" role="separator" />
      <DropdownMenuItem destructive disabled={signOut.isPending} onSelect={() => signOut.mutate()}>
        {signOut.isPending ? 'Signing out...' : 'Sign out'}
      </DropdownMenuItem>
    </DropdownMenuRoot>
  )
}

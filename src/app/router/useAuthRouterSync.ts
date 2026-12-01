import { useRouter } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'

import { useAuth } from '@/shared/lib/auth'

/**
 * Re-runs route guards when the signed-in person changes, for example when
 * a session expires or someone signs out in another tab. Without this, a
 * guarded page would stay on screen until the next navigation.
 */
export function useAuthRouterSync(): void {
  const auth = useAuth()
  const router = useRouter()
  const userKey =
    auth.status === 'loading' ? undefined : auth.status === 'signedIn' ? auth.user.id : null
  const previous = useRef<string | null | undefined>(undefined)

  useEffect(() => {
    if (userKey === undefined) return
    if (previous.current !== undefined && previous.current !== userKey) {
      void router.invalidate()
    }
    previous.current = userKey
  }, [userKey, router])
}

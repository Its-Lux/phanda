import type { Session } from '@supabase/supabase-js'
import { useQueryClient } from '@tanstack/react-query'
import { type ReactNode, useEffect, useRef, useState } from 'react'

import { supabase } from '@/shared/lib/supabase'

import { AuthContext, type AuthState } from './AuthContext'

function toAuthState(session: Session | null): AuthState {
  if (!session) return { status: 'signedOut' }
  return {
    status: 'signedIn',
    session,
    user: session.user,
    emailConfirmed: Boolean(session.user.email_confirmed_at),
  }
}

/**
 * Keeps the current Supabase session in React state. Must sit inside
 * QueryProvider: when the signed-in person changes (sign-out, or a different
 * account), the query cache is cleared so one person's orders and store data
 * never show for the next person on the same device.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const [state, setState] = useState<AuthState>({ status: 'loading' })
  const lastUserId = useRef<string | null | undefined>(undefined)

  useEffect(() => {
    // Fires INITIAL_SESSION straight away, then on every sign-in, sign-out
    // and token refresh. Do not await Supabase calls inside this callback:
    // supabase-js holds a lock while it runs, so awaiting can deadlock.
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const userId = session?.user.id ?? null
      if (lastUserId.current !== undefined && lastUserId.current !== userId) {
        queryClient.clear()
      }
      lastUserId.current = userId
      setState(toAuthState(session))
    })
    return () => data.subscription.unsubscribe()
  }, [queryClient])

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>
}

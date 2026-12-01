import type { Session, User } from '@supabase/supabase-js'
import { createContext } from 'react'

export type AuthState =
  | { status: 'loading' }
  | { status: 'signedOut' }
  | {
      status: 'signedIn'
      session: Session
      user: User
      /** join_store and invitations require a confirmed email */
      emailConfirmed: boolean
    }

export const AuthContext = createContext<AuthState | undefined>(undefined)

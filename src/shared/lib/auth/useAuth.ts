import { useContext } from 'react'

import { AuthContext, type AuthState } from './AuthContext'

/** The current auth state. Throws if AuthProvider is missing. */
export function useAuth(): AuthState {
  const state = useContext(AuthContext)
  if (state === undefined) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return state
}

import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'

import { authApi } from '../api/authApi'
import { authCallbackUrl, resolveRedirect, safeRedirect } from '../lib/safeRedirect'

export function useSignIn(redirect: string | undefined) {
  const navigate = useNavigate()
  return useMutation({
    mutationFn: authApi.signIn,
    onSuccess: () => navigate({ href: resolveRedirect(redirect), replace: true }),
  })
}

export function useSignUp(redirect: string | undefined) {
  const navigate = useNavigate()
  return useMutation({
    mutationFn: (credentials: { email: string; password: string }) =>
      authApi.signUp({ ...credentials, emailRedirectTo: authCallbackUrl(safeRedirect(redirect)) }),
    // Only when email confirmation is switched off in Supabase: signed in already
    onSuccess: ({ needsConfirmation }) => {
      if (!needsConfirmation) void navigate({ href: resolveRedirect(redirect), replace: true })
    },
  })
}

export function useResendConfirmation(redirect: string | undefined) {
  return useMutation({
    mutationFn: (email: string) =>
      authApi.resendConfirmation({
        email,
        emailRedirectTo: authCallbackUrl(safeRedirect(redirect)),
      }),
  })
}

export function useSignOut() {
  const navigate = useNavigate()
  return useMutation({
    mutationFn: authApi.signOut,
    // AuthProvider clears the query cache when the session ends
    onSuccess: () => navigate({ to: '/', replace: true }),
  })
}

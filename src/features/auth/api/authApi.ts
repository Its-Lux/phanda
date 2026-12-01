import type { AuthError } from '@supabase/supabase-js'

import { supabase } from '@/shared/lib/supabase'

/** An auth failure with a message that is safe to show. */
export class AuthFailure extends Error {
  readonly code: string | undefined

  constructor(message: string, code?: string) {
    super(message)
    this.name = 'AuthFailure'
    this.code = code
  }
}

const MESSAGES: Record<string, string> = {
  invalid_credentials: 'Email or password is incorrect.',
  email_not_confirmed: 'Confirm your email address first. Check your inbox for the link.',
  user_already_exists: 'An account with this email already exists. Try signing in.',
  email_exists: 'An account with this email already exists. Try signing in.',
  over_email_send_rate_limit: 'Too many emails sent. Please wait a while and try again.',
  over_request_rate_limit: 'Too many attempts. Please wait a minute and try again.',
  signup_disabled: 'New sign-ups are currently closed.',
  email_address_invalid: 'Enter a valid email address.',
}

function toAuthFailure(error: AuthError): AuthFailure {
  if (error.name === 'AuthRetryableFetchError' || error.status === 0) {
    return new AuthFailure("Can't reach the server. Check your connection and try again.")
  }
  const known = error.code ? MESSAGES[error.code] : undefined
  // Supabase Auth messages (for example password rules) are written for people
  return new AuthFailure(known ?? error.message, error.code)
}

export interface Credentials {
  email: string
  password: string
}

export const authApi = {
  signIn: async ({ email, password }: Credentials): Promise<void> => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw toAuthFailure(error)
  },

  /** Returns whether the person must confirm their email before signing in. */
  signUp: async ({
    email,
    password,
    emailRedirectTo,
  }: Credentials & { emailRedirectTo: string }): Promise<{ needsConfirmation: boolean }> => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo },
    })
    if (error) throw toAuthFailure(error)
    return { needsConfirmation: data.session === null }
  },

  resendConfirmation: async ({
    email,
    emailRedirectTo,
  }: {
    email: string
    emailRedirectTo: string
  }): Promise<void> => {
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
      options: { emailRedirectTo },
    })
    if (error) throw toAuthFailure(error)
  },

  /** Signs out on this device only; other devices stay signed in. */
  signOut: async (): Promise<void> => {
    const { error } = await supabase.auth.signOut({ scope: 'local' })
    if (error) throw toAuthFailure(error)
  },
}

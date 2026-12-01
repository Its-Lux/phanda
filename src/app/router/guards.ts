import { type ParsedLocation, redirect } from '@tanstack/react-router'

import { resolveRedirect } from '@/features/auth'
import { supabase } from '@/shared/lib/supabase'

/** What guarded routes add to the route context. */
export interface SessionContext {
  userId: string
  emailConfirmed: boolean
}

/**
 * Reads the session from local storage (no network call). It also waits for
 * supabase-js to finish exchanging a code from an email link, if there is one.
 */
async function readSession() {
  const { data, error } = await supabase.auth.getSession()
  return error ? null : data.session
}

/**
 * For routes that need a signed-in person. Sends everyone else to sign-in,
 * remembering where they were going. These guards shape the experience only:
 * Row Level Security still enforces every rule on the server.
 */
export async function requireSession(location: ParsedLocation): Promise<SessionContext> {
  const session = await readSession()
  if (!session) {
    throw redirect({ to: '/sign-in', search: { redirect: location.href } })
  }
  return {
    userId: session.user.id,
    emailConfirmed: Boolean(session.user.email_confirmed_at),
  }
}

/** For sign-in and sign-up: someone already signed in goes straight on. */
export async function redirectIfSignedIn(target: unknown): Promise<void> {
  const session = await readSession()
  if (session) {
    throw redirect({ href: resolveRedirect(target), replace: true })
  }
}

/** Thrown when a signed-in person opens a store area they have no role in. */
export class AccessDeniedError extends Error {
  constructor(message = "You don't have access to manage this store.") {
    super(message)
    this.name = 'AccessDeniedError'
  }
}

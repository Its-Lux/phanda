import type { PostgrestError } from '@supabase/supabase-js'

export type DatabaseErrorKind =
  | 'network'
  | 'session'
  | 'permission'
  | 'not_found'
  | 'conflict'
  | 'unavailable'
  | 'invalid'
  | 'business'
  | 'unexpected'

/**
 * A database call that failed. `message` is safe to show to a person;
 * `technicalMessage`, `code`, `details` and `hint` are for logs.
 */
export class DatabaseError extends Error {
  readonly kind: DatabaseErrorKind
  readonly code: string
  readonly technicalMessage: string
  readonly details: string | null
  readonly hint: string | null

  constructor(kind: DatabaseErrorKind, message: string, source: PostgrestError) {
    super(message)
    this.name = 'DatabaseError'
    this.kind = kind
    this.code = source.code
    this.technicalMessage = source.message
    this.details = source.details || null
    this.hint = source.hint || null
  }
}

const GENERIC = 'Something went wrong. Please try again.'

function looksLikeNetworkFailure(error: PostgrestError): boolean {
  const text = `${error.message} ${error.details}`.toLowerCase()
  return (
    text.includes('failed to fetch') ||
    text.includes('networkerror') ||
    text.includes('fetch failed') ||
    text.includes('load failed')
  )
}

/**
 * Turns a Supabase error into a DatabaseError with a readable message.
 *
 * The database functions raise messages written for people (for example
 * "slot no longer available"), so those pass through unchanged. Errors from
 * Postgres itself or from PostgREST are technical, so they get a plain message.
 */
export function toDatabaseError(error: PostgrestError): DatabaseError {
  const code = error.code ?? ''

  if (looksLikeNetworkFailure(error)) {
    return new DatabaseError(
      'network',
      "Can't reach the server. Check your connection and try again.",
      error,
    )
  }
  if (code === 'PGRST301' || code === 'PGRST303') {
    return new DatabaseError('session', 'Your session has expired. Please sign in again.', error)
  }
  if (code === '42501') {
    return new DatabaseError('permission', "You don't have permission to do that.", error)
  }
  if (code === 'PGRST116') {
    return new DatabaseError('not_found', "We couldn't find what you were looking for.", error)
  }
  if (code === '23P01') {
    // Exclusion constraint: the booking guard against double bookings
    return new DatabaseError('unavailable', 'That time is no longer available.', error)
  }
  if (code === '23505') {
    return new DatabaseError('conflict', 'That already exists.', error)
  }
  if (code === '23503') {
    return new DatabaseError(
      'conflict',
      "This is linked to other records, so it can't be changed.",
      error,
    )
  }
  if (code === '23514' || code === '23502') {
    return new DatabaseError('invalid', "Some of the details aren't valid.", error)
  }
  // P0xxx: raised by our own functions. 22xxx: invalid input, raised by our
  // functions with readable messages for bad parameters.
  if (code.startsWith('P0') || code.startsWith('22')) {
    return new DatabaseError('business', error.message || GENERIC, error)
  }
  return new DatabaseError('unexpected', GENERIC, error)
}

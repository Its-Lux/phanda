/**
 * Returns `value` only if it is a path inside this app, otherwise undefined.
 * Stops open redirects: a crafted link such as /sign-in?redirect=https://evil.example
 * must never send someone off-site after they sign in.
 */
export function safeRedirect(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined
  if (value.length === 0 || value.length > 2000) return undefined
  if (!value.startsWith('/')) return undefined
  // "//host" and "/\host" are treated as other sites by browsers
  if (value.startsWith('//') || value.startsWith('/\\')) return undefined
  // Control characters (tabs, newlines) can disguise a URL
  if ([...value].some((char) => char.charCodeAt(0) < 32)) return undefined
  return value
}

/**
 * Where to send someone after signing in. Always call this at the point of
 * use: validateSearch alone is not enough, because the router keeps search
 * params that a parent route did not validate, so a raw value can still
 * reach useSearch().
 */
export function resolveRedirect(value: unknown, fallback = '/account'): string {
  return safeRedirect(value) ?? fallback
}

/** The search params the auth pages accept. */
export interface AuthSearch {
  redirect?: string
}

export function validateAuthSearch(search: Record<string, unknown>): AuthSearch {
  const redirect = safeRedirect(search.redirect)
  return redirect ? { redirect } : {}
}

/** Where email links land. Must be allowed in Supabase Auth URL Configuration. */
export function authCallbackUrl(redirect?: string): string {
  const url = new URL('/auth/callback', window.location.origin)
  if (redirect) url.searchParams.set('redirect', redirect)
  return url.toString()
}

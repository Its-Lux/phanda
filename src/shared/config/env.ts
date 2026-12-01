/**
 * The one place environment variables are read. Vite exposes only variables
 * prefixed VITE_, and bakes their values into the bundle at build time, so
 * every value here is public. Never put a secret here.
 */

function readRequired(name: string, value: unknown): string {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env, fill it in, and restart the dev server.`,
    )
  }
  return value.trim()
}

function readSupabaseUrl(value: unknown): string {
  const url = readRequired('VITE_SUPABASE_URL', value)
  const isLocal = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(url)
  if (!url.startsWith('https://') && !isLocal) {
    throw new Error(
      'VITE_SUPABASE_URL must start with https:// (or be a local http://localhost URL).',
    )
  }
  return url.replace(/\/+$/, '')
}

/** Reads the role claim from a legacy Supabase JWT key, or null if it is not one. */
function jwtRole(key: string): string | null {
  const payload = key.split('.')[1]
  if (key.split('.').length !== 3 || payload === undefined) return null
  try {
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
    const parsed: unknown = JSON.parse(json)
    if (typeof parsed === 'object' && parsed !== null && 'role' in parsed) {
      return typeof parsed.role === 'string' ? parsed.role : null
    }
    return null
  } catch {
    return null
  }
}

/**
 * Accepts the publishable key (sb_publishable_...) or the legacy anon key.
 * Refuses secret and service_role keys: in a VITE_ variable they would ship
 * to every browser and bypass Row Level Security.
 */
function readSupabaseKey(value: unknown): string {
  const key = readRequired('VITE_SUPABASE_PUBLISHABLE_KEY', value)
  if (key.startsWith('sb_secret_') || jwtRole(key) === 'service_role') {
    throw new Error(
      'VITE_SUPABASE_PUBLISHABLE_KEY holds a secret or service_role key. Use the publishable or anon key, and rotate the secret key in the Supabase dashboard if it was ever committed or deployed.',
    )
  }
  return key
}

export const env = {
  API_ADDRESS: (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '',
  ENV_MODE: import.meta.env.VITE_ENV_MODE as string | undefined,
  SUPABASE_URL: readSupabaseUrl(import.meta.env.VITE_SUPABASE_URL),
  SUPABASE_PUBLISHABLE_KEY: readSupabaseKey(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY),
  IS_DEV: import.meta.env.DEV,
  IS_PROD: import.meta.env.PROD,
} as const

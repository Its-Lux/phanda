import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { ErrorBoundary } from '@/app/providers/ErrorBoundary'
import { QueryProvider } from '@/app/providers/QueryProvider'
import { ThemeProvider } from '@/shared/lib'
import { AuthProvider } from '@/shared/lib/auth'
import { env } from '@/shared/config/env'
import { router } from '@/app/router/router'
import './index.css'

const supabaseOrigin = new URL(env.SUPABASE_URL).origin

async function enableMocking() {
  if (import.meta.env.DEV || import.meta.env.VITE_ENABLE_MOCKS === 'true') {
    const { worker } = await import('@/test/browser')
    return worker.start({
      // Supabase calls go to the real project, so they are expected to be
      // unhandled by the mocks. Warn only about other unmocked requests.
      onUnhandledRequest(request, print) {
        if (new URL(request.url).origin === supabaseOrigin) return
        print.warning()
      },
    })
  }
}

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('index.html has no element with id "root"')
}

enableMocking()
  .catch((error: unknown) => console.error('Could not start the mock layer', error))
  .then(() => {
    ReactDOM.createRoot(rootElement).render(
      <StrictMode>
        <ErrorBoundary>
          <ThemeProvider>
            <QueryProvider>
              <AuthProvider>
                <RouterProvider router={router} />
              </AuthProvider>
            </QueryProvider>
          </ThemeProvider>
        </ErrorBoundary>
      </StrictMode>,
    )
  })

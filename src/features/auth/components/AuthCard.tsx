import type { ReactNode } from 'react'

interface AuthCardProps {
  title: string
  children: ReactNode
  footer?: ReactNode
}

/** The centred panel shared by the sign-in, sign-up and callback pages. */
export function AuthCard({ title, children, footer }: AuthCardProps) {
  return (
    <section aria-labelledby="auth-heading" className="mx-auto w-full max-w-sm px-4 py-8 sm:py-12">
      <div className="rounded-xl border border-current/15 p-6 shadow-sm">
        <h1 id="auth-heading" className="mb-6 text-2xl font-bold">
          {title}
        </h1>
        {children}
      </div>
      {footer && <div className="mt-4 text-center text-sm">{footer}</div>}
    </section>
  )
}

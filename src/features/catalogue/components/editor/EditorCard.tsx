import type { ReactNode } from 'react'

interface EditorCardProps {
  id: string
  title: string
  description?: string
  children: ReactNode
}

/** One section of the long editor page. The id is the section nav's anchor. */
export function EditorCard({ id, title, description, children }: EditorCardProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 rounded-card border border-border bg-surface px-5 py-5 sm:px-6"
    >
      <h2 id={`${id}-title`} className="font-display text-xl">
        {title}
      </h2>
      {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      <div className="mt-4 flex flex-col gap-4">{children}</div>
    </section>
  )
}

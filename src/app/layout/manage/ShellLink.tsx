import { useNavigate } from '@tanstack/react-router'
import type { MouseEvent, ReactNode } from 'react'

interface ShellLinkProps {
  href: string
  className: string
  current?: boolean
  onNavigate?: () => void
  children: ReactNode
}

/**
 * A real link (so Ctrl/Cmd-click, middle-click and "copy link" work) that
 * navigates inside the app on a plain click.
 */
export function ShellLink({ href, className, current, onNavigate, children }: ShellLinkProps) {
  const navigate = useNavigate()

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onNavigate?.()
    void navigate({ href })
  }

  return (
    <a
      href={href}
      aria-current={current ? 'page' : undefined}
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  )
}

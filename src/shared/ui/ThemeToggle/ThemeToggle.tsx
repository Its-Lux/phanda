import { FaMoon, FaSun } from 'react-icons/fa'
import { useTheme } from '@/shared/lib'

export type ThemeToggleTone = 'default' | 'onAccent'

interface ThemeToggleProps {
  /** onAccent: for coloured bars such as the staff top bar. */
  tone?: ThemeToggleTone
  className?: string
}

const toneClasses: Record<ThemeToggleTone, string> = {
  default: 'hover:bg-sand',
  onAccent: 'text-accent-foreground hover:bg-white/15',
}

export function ThemeToggle({ tone = 'default', className = '' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`rounded-full p-2 transition-colors ${toneClasses[tone]} ${className}`}
    >
      {isDark ? (
        <FaSun className="size-4" aria-hidden="true" />
      ) : (
        <FaMoon className="size-4" aria-hidden="true" />
      )}
    </button>
  )
}

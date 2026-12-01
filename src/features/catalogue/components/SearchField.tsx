import { useEffect, useId, useRef, useState } from 'react'
import { FaSearch } from 'react-icons/fa'

interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
  label: string
  placeholder?: string
  /** Waits this long after typing stops before reporting the change. */
  delayMs?: number
}

/**
 * A search box that reports changes after a short pause, so the URL and the
 * list don't update on every key press. Typing never loses focus, and an
 * outside change (such as "Clear filters") still updates the box.
 */
export function SearchField({
  value,
  onChange,
  label,
  placeholder,
  delayMs = 250,
}: SearchFieldProps) {
  const id = useId()
  const [text, setText] = useState(value)
  const lastReported = useRef(value)

  // An outside change, not one we reported ourselves
  useEffect(() => {
    if (value !== lastReported.current) {
      lastReported.current = value
      setText(value)
    }
  }, [value])

  useEffect(() => {
    if (text === lastReported.current) return
    const timer = window.setTimeout(() => {
      lastReported.current = text
      onChange(text)
    }, delayMs)
    return () => window.clearTimeout(timer)
  }, [text, delayMs, onChange])

  return (
    <div className="flex h-10 w-full items-center gap-2.5 rounded-control border border-input bg-surface px-3 sm:w-80">
      <FaSearch className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        type="search"
        value={text}
        placeholder={placeholder}
        onChange={(event) => setText(event.target.value)}
        className="h-full min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
      />
    </div>
  )
}

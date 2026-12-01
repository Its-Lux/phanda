import { useNavigate } from '@tanstack/react-router'
import { type FormEvent, useId, useState } from 'react'
import { FaSearch } from 'react-icons/fa'

import type { FinanceSearch, InvoiceStatusFilter } from '../types'

interface InvoiceFiltersProps {
  storeSlug: string
  search: FinanceSearch
  months: { value: string; label: string }[]
}

const STATUS_OPTIONS: { value: InvoiceStatusFilter; label: string }[] = [
  { value: 'all', label: 'Status: all' },
  { value: 'issued', label: 'Status: issued' },
  { value: 'paid', label: 'Status: paid' },
  { value: 'overdue', label: 'Status: overdue' },
  { value: 'credited', label: 'Status: credited' },
  { value: 'void', label: 'Status: void' },
]

const pill =
  'h-9 rounded-full border border-border bg-surface px-3 text-[13px] font-semibold text-foreground'

/**
 * Search runs on Enter (each search is a database query); the filters
 * apply straight away. Everything lives in the URL. The page gives this a
 * `key` of the current search, so the box resets when the URL changes.
 */
export function InvoiceFilters({ storeSlug, search, months }: InvoiceFiltersProps) {
  const navigate = useNavigate()
  const inputId = useId()
  const [text, setText] = useState(search.q ?? '')

  function go(next: FinanceSearch) {
    void navigate({
      to: '/manage/$storeSlug/finance',
      params: { storeSlug },
      search: { ...next, page: undefined },
    })
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    go({ ...search, q: text.trim() || undefined })
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <form role="search" onSubmit={submit} className="flex w-full max-w-sm gap-2">
        <label htmlFor={inputId} className="sr-only">
          Search by invoice number, order number or customer
        </label>
        <div className="flex h-10 flex-1 items-center gap-2.5 rounded-control border border-input bg-surface px-3">
          <FaSearch className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            id={inputId}
            type="search"
            value={text}
            placeholder="INV-, #order or customer"
            onChange={(event) => setText(event.target.value)}
            className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <button
          type="submit"
          className="h-10 rounded-control border border-border-strong bg-surface px-4 text-sm font-semibold hover:bg-sand"
        >
          Search
        </button>
      </form>
      <select
        aria-label="Status"
        className={pill}
        value={search.status ?? 'all'}
        onChange={(event) => {
          const value = event.target.value as InvoiceStatusFilter
          go({ ...search, status: value === 'all' ? undefined : value })
        }}
      >
        {STATUS_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <select
        aria-label="Issued in"
        className={pill}
        value={search.month ?? ''}
        onChange={(event) => go({ ...search, month: event.target.value || undefined })}
      >
        <option value="">Issued: any time</option>
        {months.map((month) => (
          <option key={month.value} value={month.value}>
            Issued: {month.label}
          </option>
        ))}
      </select>
    </div>
  )
}

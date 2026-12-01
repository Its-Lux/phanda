import { Link, useNavigate } from '@tanstack/react-router'
import { type FormEvent, useId, useState } from 'react'
import { FaSearch } from 'react-icons/fa'

import { STATUS_LABELS } from '../lib/status'
import type { OrdersSearch, StatusFilter } from '../types'

interface OrdersFiltersProps {
  storeSlug: string
  search: OrdersSearch
  counts: Partial<Record<StatusFilter, number>>
}

const CHIPS: StatusFilter[] = ['all', 'pending', 'confirmed', 'fulfilled', 'cancelled', 'refunded']

/**
 * Status chips (real links, each with its own address) and a search box.
 * Searching runs on Enter rather than on every key, because each search is
 * a database query. The page gives this a `key` of the current search, so
 * the box resets when the URL changes elsewhere (back button, chips).
 */
export function OrdersFilters({ storeSlug, search, counts }: OrdersFiltersProps) {
  const navigate = useNavigate()
  const inputId = useId()
  const [text, setText] = useState(search.q ?? '')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void navigate({
      to: '/manage/$storeSlug/orders',
      params: { storeSlug },
      search: { status: search.status, q: text.trim() || undefined },
    })
  }

  return (
    <div className="flex flex-col gap-3">
      <form role="search" onSubmit={submit} className="flex w-full max-w-md gap-2">
        <label htmlFor={inputId} className="sr-only">
          Search by order number or customer name
        </label>
        <div className="flex h-10 flex-1 items-center gap-2.5 rounded-control border border-input bg-surface px-3">
          <FaSearch className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            id={inputId}
            type="search"
            value={text}
            placeholder="Search by order or customer"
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

      <nav aria-label="Order status" className="flex flex-wrap gap-2">
        {CHIPS.map((chip) => {
          const active = (search.status ?? 'all') === chip
          const count = counts[chip]
          return (
            <Link
              key={chip}
              to="/manage/$storeSlug/orders"
              params={{ storeSlug }}
              search={{ status: chip === 'all' ? undefined : chip, q: search.q }}
              aria-current={active ? 'page' : undefined}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-semibold no-underline ${
                active
                  ? 'border-accent bg-accent-subtle text-accent-hover'
                  : 'border-border bg-surface text-foreground hover:bg-sand'
              }`}
            >
              {chip === 'all' ? 'All' : STATUS_LABELS[chip]}
              {count !== undefined && <span className="money font-medium text-muted">{count}</span>}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}

import { Link } from '@tanstack/react-router'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

import type { OrdersSearch } from '../types'

interface PaginationProps {
  storeSlug: string
  search: OrdersSearch
  page: number
  pageSize: number
  total: number
}

const arrow =
  'inline-flex size-9 items-center justify-center rounded-control border border-border bg-surface text-foreground hover:bg-sand'
const disabledArrow =
  'inline-flex size-9 items-center justify-center rounded-control border border-border text-muted-foreground opacity-50'

/** "1-25 of 326" with previous and next links. */
export function Pagination({ storeSlug, search, page, pageSize, total }: PaginationProps) {
  const first = total === 0 ? 0 : (page - 1) * pageSize + 1
  const last = Math.min(total, page * pageSize)
  const hasPrevious = page > 1
  const hasNext = last < total
  const toPage = (next: number) => ({
    ...search,
    page: next > 1 ? next : undefined,
    selected: undefined,
  })

  return (
    <nav
      aria-label="Pages"
      className="flex items-center justify-between gap-3 px-1 text-[13px] font-medium text-muted"
    >
      <span className="money">
        {first}&ndash;{last} of {total}
      </span>
      <span className="flex gap-2">
        {hasPrevious ? (
          <Link
            to="/manage/$storeSlug/orders"
            params={{ storeSlug }}
            search={toPage(page - 1)}
            className={arrow}
            aria-label="Previous page"
          >
            <FaChevronLeft className="size-3" aria-hidden="true" />
          </Link>
        ) : (
          <span className={disabledArrow} aria-hidden="true">
            <FaChevronLeft className="size-3" />
          </span>
        )}
        {hasNext ? (
          <Link
            to="/manage/$storeSlug/orders"
            params={{ storeSlug }}
            search={toPage(page + 1)}
            className={arrow}
            aria-label="Next page"
          >
            <FaChevronRight className="size-3" aria-hidden="true" />
          </Link>
        ) : (
          <span className={disabledArrow} aria-hidden="true">
            <FaChevronRight className="size-3" />
          </span>
        )}
      </span>
    </nav>
  )
}

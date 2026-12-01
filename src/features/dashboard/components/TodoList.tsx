import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { formatCents } from '@/shared/lib/money'

import type { TodoSummary } from '../types'

interface TodoListProps {
  todo: TodoSummary
  storeSlug: string
  now: Date
}

const actionLink =
  'inline-flex h-9 shrink-0 items-center rounded-control border border-border-strong bg-surface px-3.5 text-[13px] font-semibold text-foreground no-underline hover:bg-sand'

function timeLeft(expiresAt: string, now: Date): string {
  const minutes = Math.max(0, Math.round((new Date(expiresAt).getTime() - now.getTime()) / 60_000))
  const hours = Math.floor(minutes / 60)
  return hours > 0 ? `${hours} h ${minutes % 60} min` : `${minutes} min`
}

interface Item {
  key: string
  tag: string
  tone: string
  title: string
  detail?: string
  action?: ReactNode
}

/** "To do": each item says what needs doing, with a button that goes there. */
export function TodoList({ todo, storeSlug, now }: TodoListProps) {
  const items: Item[] = []

  if (todo.expiring.first) {
    const first = todo.expiring.first
    items.push({
      key: 'expiring',
      tag: 'Expiring',
      tone: 'bg-status-danger-bg text-status-danger',
      title:
        todo.expiring.count > 1
          ? `#${first.orderNumber} and ${todo.expiring.count - 1} more are still unpaid`
          : `#${first.orderNumber} is still unpaid`,
      detail: `Payment window closes in ${timeLeft(first.expiresAt, now)}`,
      action: (
        <Link
          to="/manage/$storeSlug/orders/$orderId"
          params={{ storeSlug, orderId: first.id }}
          className={actionLink}
        >
          Open order
        </Link>
      ),
    })
  }
  if (todo.toShipCount > 0) {
    items.push({
      key: 'ship',
      tag: 'To ship',
      tone: 'bg-status-confirmed-bg text-status-confirmed',
      title: `${todo.toShipCount} confirmed ${todo.toShipCount === 1 ? 'order needs' : 'orders need'} a shipment`,
      action: (
        <Link to="/manage/$storeSlug/shipments" params={{ storeSlug }} className={actionLink}>
          Create shipments
        </Link>
      ),
    })
  }
  if (todo.refunds && todo.refunds.count > 0) {
    items.push({
      key: 'refunds',
      tag: 'Refund',
      tone: 'bg-status-refunded-bg text-status-refunded',
      title: `${formatCents(todo.refunds.totalCents)} owed back`,
      detail: `${todo.refunds.count} ${todo.refunds.count === 1 ? 'customer' : 'customers'}`,
      action: (
        <Link
          to="/manage/$storeSlug/finance"
          params={{ storeSlug }}
          search={{ tab: 'refunds' }}
          className={actionLink}
        >
          Record refund
        </Link>
      ),
    })
  }
  if (todo.lowStock.count > 0) {
    items.push({
      key: 'stock',
      tag: 'Low stock',
      tone: 'bg-status-pending-bg text-status-pending',
      title: `${todo.lowStock.count} ${todo.lowStock.count === 1 ? 'variant is' : 'variants are'} at 5 or fewer`,
      detail: todo.lowStock.firstName
        ? todo.lowStock.count > 1
          ? `${todo.lowStock.firstName} and ${todo.lowStock.count - 1} more`
          : todo.lowStock.firstName
        : undefined,
      action: (
        <Link
          to="/manage/$storeSlug/catalogue"
          params={{ storeSlug }}
          search={{ stock: 'low' }}
          className={actionLink}
        >
          Review
        </Link>
      ),
    })
  }

  if (items.length === 0) {
    return <p className="py-2 text-sm text-muted">Nothing needs your attention right now.</p>
  }

  return (
    <ul className="flex flex-col divide-y divide-well">
      {items.map((item) => (
        <li key={item.key} className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0">
          <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${item.tone}`}>
            {item.tag}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold">{item.title}</span>
            {item.detail && <span className="block text-[13px] text-muted">{item.detail}</span>}
          </span>
          {item.action}
        </li>
      ))}
    </ul>
  )
}

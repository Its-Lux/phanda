import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { formatCents } from '@/shared/lib/money'
import { hasRole } from '@/shared/lib/roles'
import { SkeletonLoader } from '@/shared/ui/SkeletonLoader'

import { KpiCard } from '../components/KpiCard'
import { TodayBookings } from '../components/TodayBookings'
import { TodoList } from '../components/TodoList'
import { TopItemsList } from '../components/TopItemsCard'
import { TrendCard } from '../components/TrendCard'
import {
  dateInZone,
  formatRange,
  greetingFor,
  longDate,
  monthToDate,
  percentChange,
} from '../lib/period'
import { bookingsQuery, kpisQuery, todoQuery, topItemsQuery } from '../queries/dashboardQueries'

const manageRoute = getRouteApi('/_authed/manage/$storeSlug')

const card = 'flex flex-col gap-3 rounded-card border border-border bg-surface p-5 shadow-card'

function CardError({ what, message }: { what: string; message: string }) {
  return (
    <p role="alert" className="text-sm text-status-danger">
      Couldn&apos;t load {what}. {message}
    </p>
  )
}

interface DashboardPageProps {
  /** Shown under the greeting, for example the store's deactivated notice. */
  notice?: ReactNode
}

/**
 * Hi-fi 01, the dashboard. Sales figures, the trend and top items come from
 * the backend's reporting functions, which only owners and admins may run,
 * so other roles see the to-do list and bookings.
 */
export function DashboardPage({ notice }: DashboardPageProps) {
  const { store, role } = manageRoute.useRouteContext()
  const canSeeMoney = hasRole(role, 'admin')
  const now = new Date()
  const today = dateInZone(now, store.timezone)
  const { current, previous } = monthToDate(today)
  const compareLabel = formatRange(previous)

  const kpis = useQuery({ ...kpisQuery(store.id, current), enabled: canSeeMoney })
  const kpisBefore = useQuery({ ...kpisQuery(store.id, previous), enabled: canSeeMoney })
  const topItems = useQuery({ ...topItemsQuery(store.id, current), enabled: canSeeMoney })
  const todo = useQuery(todoQuery(store.id, canSeeMoney))
  const bookings = useQuery(bookingsQuery(store.id, store.timezone))

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-8 sm:py-8">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-[30px] leading-tight sm:text-[36px]">
            {greetingFor(now, store.timezone)}
          </h1>
          <p className="text-muted">
            {longDate(now, store.timezone)} &middot; {store.timezone}
          </p>
        </div>
        {canSeeMoney && (
          <p className="text-[13px] text-muted">
            {formatRange(current)}, compared with {compareLabel}
          </p>
        )}
      </header>

      {notice}

      <section aria-label="Key figures" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {canSeeMoney &&
          (kpis.isPending || kpisBefore.isPending ? (
            <div className="sm:col-span-2 xl:col-span-3">
              <SkeletonLoader heights={[112]} label="Loading key figures" />
            </div>
          ) : kpis.error || kpisBefore.error ? (
            <div className="sm:col-span-2 xl:col-span-3">
              <CardError
                what="sales figures"
                message={(kpis.error ?? kpisBefore.error)?.message ?? ''}
              />
            </div>
          ) : (
            <>
              <KpiCard
                label="Sales incl. VAT"
                value={formatCents(kpis.data.totalCents)}
                change={percentChange(kpis.data.totalCents, kpisBefore.data.totalCents)}
                compareLabel={compareLabel}
              />
              <KpiCard
                label="Orders"
                value={String(kpis.data.orders)}
                change={percentChange(kpis.data.orders, kpisBefore.data.orders)}
                compareLabel={compareLabel}
              />
              <KpiCard
                label="Avg order value"
                value={formatCents(kpis.data.averageOrderCents)}
                change={percentChange(
                  kpis.data.averageOrderCents,
                  kpisBefore.data.averageOrderCents,
                )}
                compareLabel={compareLabel}
              />
            </>
          ))}
        <KpiCard
          label="Bookings, next 7 days"
          value={bookings.data ? String(bookings.data.nextSevenDays) : '\u2013'}
          sub={bookings.data ? `${bookings.data.today.length} today` : undefined}
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section aria-labelledby="todo-title" className={card}>
          <h2 id="todo-title" className="text-[15px] font-semibold">
            To do
          </h2>
          {todo.isPending ? (
            <SkeletonLoader heights={[52, 52, 52]} label="Loading to-do list" />
          ) : todo.error ? (
            <CardError what="the to-do list" message={todo.error.message} />
          ) : (
            <TodoList todo={todo.data} storeSlug={store.slug} now={now} />
          )}
        </section>

        <section aria-labelledby="bookings-title" className={card}>
          <h2 id="bookings-title" className="text-[15px] font-semibold">
            Today&apos;s bookings
          </h2>
          {bookings.isPending ? (
            <SkeletonLoader heights={[44, 44, 44]} label="Loading bookings" />
          ) : bookings.error ? (
            <CardError what="bookings" message={bookings.error.message} />
          ) : (
            <TodayBookings bookings={bookings.data.today} timeZone={store.timezone} />
          )}
        </section>
      </div>

      {canSeeMoney && (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <TrendCard storeId={store.id} today={today} />
          <section aria-labelledby="top-title" className={card}>
            <h2 id="top-title" className="text-[15px] font-semibold">
              Top items <span className="font-normal text-muted">sales excl. VAT</span>
            </h2>
            {topItems.isPending ? (
              <SkeletonLoader heights={[36, 36, 36, 36]} label="Loading top items" />
            ) : topItems.error ? (
              <CardError what="top items" message={topItems.error.message} />
            ) : (
              <TopItemsList items={topItems.data} />
            )}
          </section>
        </div>
      )}
    </div>
  )
}

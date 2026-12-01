import type { TodayBooking } from '../types'

interface TodayBookingsProps {
  bookings: TodayBooking[]
  timeZone: string
}

function duration(startsAt: string, endsAt: string): string {
  const minutes = Math.round((new Date(endsAt).getTime() - new Date(startsAt).getTime()) / 60_000)
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest} min`
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`
}

/** Today's bookings in time order, in the store's timezone. */
export function TodayBookings({ bookings, timeZone }: TodayBookingsProps) {
  const time = new Intl.DateTimeFormat('en-ZA', { hour: '2-digit', minute: '2-digit', timeZone })
  if (bookings.length === 0) {
    return <p className="py-2 text-sm text-muted">No bookings today.</p>
  }
  return (
    <ol className="flex flex-col divide-y divide-well">
      {bookings.map((booking) => (
        <li key={booking.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
          <time
            dateTime={booking.startsAt}
            className="money w-12 shrink-0 pt-0.5 text-sm font-semibold"
          >
            {time.format(new Date(booking.startsAt))}
          </time>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold">{booking.serviceName}</span>
            <span className="block text-[13px] text-muted">
              {[booking.customerName, duration(booking.startsAt, booking.endsAt)]
                .filter(Boolean)
                .join(' \u00b7 ')}
            </span>
          </span>
          {booking.resourceName && (
            <span className="shrink-0 rounded-full bg-sand px-2.5 py-0.5 text-[12px] font-medium text-foreground-soft">
              {booking.resourceName}
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}

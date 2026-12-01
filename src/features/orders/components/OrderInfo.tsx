import { Badge } from '@/shared/ui/Badge'

import { formatDateTime } from '../lib/dates'
import { maskPhone } from '../lib/orderRules'
import { fulfilmentLabel, paymentNote } from '../lib/paymentNote'
import { HISTORY_LABELS, SHIPMENT_LABELS, statusSteps } from '../lib/status'
import type { OrderDetail } from '../types'
import { PaymentBadge } from './OrderBadges'

/** Pending, Confirmed, Fulfilled: where the order is. */
export function OrderStepper({ order }: { order: OrderDetail }) {
  const steps = statusSteps(order.status)
  return (
    <ol className="flex flex-wrap items-center gap-2" aria-label="Order progress">
      {steps.map((step, index) => (
        <li key={step.label} className="flex items-center gap-2">
          <span
            className={`flex size-6 items-center justify-center rounded-full border text-[12px] font-semibold ${
              step.state === 'done'
                ? 'border-accent bg-accent text-accent-foreground'
                : step.state === 'current'
                  ? 'border-accent bg-surface text-accent'
                  : 'border-border bg-surface text-muted-foreground'
            }`}
            aria-hidden="true"
          >
            {step.state === 'done' ? '\u2713' : index + 1}
          </span>
          <span
            className={`text-sm ${step.state === 'upcoming' ? 'text-muted-foreground' : 'font-semibold'}`}
          >
            {step.label}
            <span className="sr-only">
              {step.state === 'done' ? ', done' : step.state === 'current' ? ', current step' : ''}
            </span>
          </span>
          {index < steps.length - 1 && (
            <span
              className={`h-px w-6 sm:w-10 ${step.state === 'done' ? 'bg-accent' : 'bg-border'}`}
              aria-hidden="true"
            />
          )}
        </li>
      ))}
    </ol>
  )
}

export function CustomerBlock({ order }: { order: OrderDetail }) {
  const contact = [order.customer?.email, maskPhone(order.customer?.phone ?? null)]
    .filter(Boolean)
    .join(' \u00b7 ')
  return (
    <div>
      <p className="eyebrow pb-1.5">Customer</p>
      <p className="font-semibold">{order.customer?.name ?? 'Walk-in customer'}</p>
      {contact && <p className="text-[13px] text-muted">{contact}</p>}
    </div>
  )
}

export function PaymentBlock({ order }: { order: OrderDetail }) {
  const note = paymentNote(order)
  return (
    <div>
      <p className="eyebrow pb-1.5">Payment</p>
      <PaymentBadge paymentStatus={order.paymentStatus} expiresAt={order.expiresAt} />
      {note && <p className="mt-1.5 text-[13px] text-muted">{note}</p>}
    </div>
  )
}

export function FulfilmentBlock({ order }: { order: OrderDetail }) {
  return (
    <div>
      <p className="eyebrow pb-1.5">Fulfilment</p>
      <p className="font-medium">{fulfilmentLabel(order)}</p>
      {order.addressText && <p className="text-[13px] text-muted">{order.addressText}</p>}
    </div>
  )
}

export function ShipmentsBlock({ order }: { order: OrderDetail }) {
  if (order.shipments.length === 0) {
    const text =
      order.fulfilmentType === 'pickup'
        ? 'Pickup order. No shipment needed.'
        : order.status === 'cancelled'
          ? 'Nothing was shipped.'
          : order.status === 'pending'
            ? 'No shipments yet. Confirm the order first.'
            : 'No shipments yet.'
    return <p className="text-sm text-muted">{text}</p>
  }
  return (
    <ul className="flex flex-col gap-2.5">
      {order.shipments.map((shipment) => {
        const status = SHIPMENT_LABELS[shipment.status] ?? {
          label: shipment.status,
          variant: 'neutral' as const,
        }
        const when = shipment.deliveredAt
          ? `Delivered ${formatDateTime(shipment.deliveredAt)}`
          : shipment.shippedAt
            ? `Dispatched ${formatDateTime(shipment.shippedAt)}`
            : 'Not dispatched yet'
        return (
          <li
            key={shipment.id}
            className="flex flex-wrap items-center gap-3 rounded-xl border border-border px-4 py-3"
          >
            <span className="money font-semibold">{shipment.displayNumber}</span>
            <Badge variant={status.variant}>{status.label}</Badge>
            <span className="text-[13px] text-muted">
              {shipment.units} {shipment.units === 1 ? 'unit' : 'units'}
              {shipment.carrier ? ` \u00b7 ${shipment.carrier}` : ''}
              {` \u00b7 ${when}`}
            </span>
            {shipment.trackingUrl && (
              <a
                href={shipment.trackingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto text-sm font-semibold"
              >
                Track<span className="sr-only"> {shipment.displayNumber} (opens in a new tab)</span>
              </a>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export function HistoryBlock({ order }: { order: OrderDetail }) {
  if (order.history.length === 0) return null
  return (
    <div>
      <p className="eyebrow pb-2">Status history</p>
      <ol className="flex flex-col gap-2.5">
        {order.history.map((entry) => (
          <li key={`${entry.toStatus}-${entry.changedAt}`} className="flex gap-2.5 text-[13.5px]">
            <span className="mt-1.5 size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block font-medium">
                {HISTORY_LABELS[entry.toStatus]}
                {entry.reason ? `: ${entry.reason}` : ''}
              </span>
              <span className="block text-[12.5px] text-muted">
                {formatDateTime(entry.changedAt)}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

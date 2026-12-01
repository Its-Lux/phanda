import { useQuery } from '@tanstack/react-query'
import { useId, useState } from 'react'
import { FaCheck } from 'react-icons/fa'

import { Button } from '@/shared/ui/Button'
import { Input } from '@/shared/ui/Input'
import { Label } from '@/shared/ui/Label'
import { QuantityStepper } from '@/shared/ui/QuantityStepper'
import { SkeletonLoader } from '@/shared/ui/SkeletonLoader'

import { useShipmentMutations } from '../hooks/useShipmentMutations'
import { formatAddress } from '../lib/address'
import { SHIPMENT_STATUS_LABELS } from '../lib/packLines'
import { CARRIER_SUGGESTIONS, trackingUrlProblem } from '../lib/tracking'
import { packLinesQuery } from '../queries/shipmentQueries'
import type { OrderToShip } from '../types'

interface PackPanelProps {
  storeId: string
  order: OrderToShip
  canEdit: boolean
  /** Called after saving, so the page can open the next order. */
  onDone: () => void
}

/**
 * Hi-fi 02, screen B: pack one order. Tick the lines in the parcel, set
 * how many of each, add the courier and an optional tracking link.
 */
export function PackPanel({ storeId, order, canEdit, onDone }: PackPanelProps) {
  const id = useId()
  const lines = useQuery(packLinesQuery(storeId, order.id))
  const { create } = useShipmentMutations(storeId)
  // Quantities chosen per order line; a line is in the parcel when above 0
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [carrier, setCarrier] = useState('')
  const [trackingUrl, setTrackingUrl] = useState('')
  const [notes, setNotes] = useState('')
  const [touchedUrl, setTouchedUrl] = useState(false)

  const packable = (lines.data ?? []).filter((line) => line.remaining > 0)
  const quantityFor = (orderItemId: string, remaining: number) =>
    quantities[orderItemId] ?? remaining
  const chosen = packable
    .map((line) => ({
      orderItemId: line.orderItemId,
      quantity: quantityFor(line.orderItemId, line.remaining),
    }))
    .filter((line) => line.quantity > 0)
  const urlProblem = trackingUrlProblem(trackingUrl)
  const canSave = canEdit && chosen.length > 0 && !urlProblem && !create.isPending
  const address = formatAddress(order.address)

  function save(shipNow: boolean) {
    create.mutate(
      { orderId: order.id, lines: chosen, carrier, trackingUrl, notes, shipNow },
      { onSuccess: onDone },
    )
  }

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="flex flex-col gap-4 rounded-card border border-border bg-surface p-5 shadow-card"
    >
      <header>
        <h2 id={`${id}-title`} className="font-display text-xl">
          Pack <span className="money">#{order.orderNumber}</span>
        </h2>
        <p className="mt-1 text-sm text-muted">{address ?? 'No delivery address on this order.'}</p>
        {order.address?.delivery_instructions && (
          <p className="mt-1 text-[13px] text-muted">Note: {order.address.delivery_instructions}</p>
        )}
      </header>

      {!canEdit && (
        <p
          role="status"
          className="rounded-control bg-status-neutral-bg px-4 py-3 text-sm text-muted"
        >
          View only. Ask a staff member or admin to create shipments.
        </p>
      )}

      {lines.isPending ? (
        <SkeletonLoader heights={[44, 44]} label="Loading order lines" />
      ) : lines.error ? (
        <p role="alert" className="text-sm text-status-danger">
          Couldn&apos;t load this order. {lines.error.message}
        </p>
      ) : (
        <ul className="flex flex-col divide-y divide-well rounded-xl border border-border">
          {lines.data.map((line) => {
            const done = line.remaining === 0
            const qty = quantityFor(line.orderItemId, line.remaining)
            return (
              <li key={line.orderItemId} className="flex flex-wrap items-center gap-3 px-3.5 py-3">
                {done ? (
                  <FaCheck className="size-3.5 shrink-0 text-status-success" aria-hidden="true" />
                ) : (
                  <input
                    type="checkbox"
                    checked={qty > 0}
                    disabled={!canEdit}
                    aria-label={`Include ${line.description}`}
                    onChange={(event) =>
                      setQuantities((current) => ({
                        ...current,
                        [line.orderItemId]: event.target.checked ? line.remaining : 0,
                      }))
                    }
                    className="size-4 accent-accent"
                  />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">
                    {line.description}{' '}
                    <span className="money text-muted">&times; {line.ordered}</span>
                  </span>
                  {line.inShipments.length > 0 && (
                    <span className="block text-[12.5px] text-muted">
                      In{' '}
                      {line.inShipments
                        .map(
                          (shipment) =>
                            `${shipment.displayNumber} \u00b7 ${SHIPMENT_STATUS_LABELS[shipment.status]}`,
                        )
                        .join(', ')}
                    </span>
                  )}
                </span>
                {!done && (
                  <span className="flex items-center gap-2">
                    <QuantityStepper
                      value={qty}
                      max={line.remaining}
                      disabled={!canEdit}
                      label={`${line.description} quantity`}
                      onChange={(value) =>
                        setQuantities((current) => ({ ...current, [line.orderItemId]: value }))
                      }
                    />
                    <span className="money text-[13px] text-muted">of {line.remaining}</span>
                  </span>
                )}
              </li>
            )
          })}
          {lines.data.length === 0 && (
            <li className="px-3.5 py-3 text-sm text-muted">This order has no products to ship.</li>
          )}
        </ul>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${id}-carrier`}>Carrier</Label>
          <Input
            id={`${id}-carrier`}
            list={`${id}-carriers`}
            value={carrier}
            maxLength={80}
            disabled={!canEdit}
            onChange={(event) => setCarrier(event.target.value)}
          />
          <datalist id={`${id}-carriers`}>
            {CARRIER_SUGGESTIONS.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${id}-tracking`}>
            Tracking link <span className="font-normal text-muted">optional</span>
          </Label>
          <Input
            id={`${id}-tracking`}
            type="url"
            inputMode="url"
            placeholder="https://"
            value={trackingUrl}
            disabled={!canEdit}
            error={touchedUrl ? (urlProblem ?? undefined) : undefined}
            onBlur={() => setTouchedUrl(true)}
            onChange={(event) => setTrackingUrl(event.target.value)}
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={`${id}-notes`}>
          Note <span className="font-normal text-muted">optional</span>
        </Label>
        <Input
          id={`${id}-notes`}
          value={notes}
          maxLength={500}
          disabled={!canEdit}
          onChange={(event) => setNotes(event.target.value)}
        />
      </div>

      {create.error && (
        <p
          role="alert"
          className="rounded-control bg-status-danger-bg px-4 py-3 text-sm text-status-danger"
        >
          {create.error.message}
        </p>
      )}

      {canEdit && (
        <>
          <div className="flex flex-wrap gap-2.5">
            <Button variant="secondary" disabled={!canSave} onClick={() => save(false)}>
              Save draft
            </Button>
            <Button disabled={!canSave} isLoading={create.isPending} onClick={() => save(true)}>
              Create and mark shipped
            </Button>
          </div>
          <p className="text-[13px] text-muted">
            {chosen.length === 0
              ? 'Tick at least one item to put in this parcel.'
              : 'When this is saved, the next order opens.'}
          </p>
        </>
      )}
    </section>
  )
}

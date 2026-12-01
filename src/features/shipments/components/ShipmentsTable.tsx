import { Button } from '@/shared/ui/Button'

import { useShipmentMutations } from '../hooks/useShipmentMutations'
import type { ShipmentSummary, ShipmentsTab } from '../types'

interface ShipmentsTableProps {
  storeId: string
  tab: Exclude<ShipmentsTab, 'to-ship'>
  shipments: ShipmentSummary[]
  canEdit: boolean
}

const head = 'eyebrow px-4 py-3 text-left'
const dateFormat = new Intl.DateTimeFormat('en-ZA', { day: 'numeric', month: 'short' })

function dateFor(shipment: ShipmentSummary, tab: ShipmentsTableProps['tab']): string {
  const value =
    tab === 'delivered'
      ? shipment.deliveredAt
      : tab === 'in-transit'
        ? shipment.shippedAt
        : shipment.createdAt
  return value ? dateFormat.format(new Date(value)) : '\u2013'
}

/** In transit, delivered and draft shipments, with the next action for each. */
export function ShipmentsTable({ storeId, tab, shipments, canEdit }: ShipmentsTableProps) {
  const { markShipped, markDelivered, cancel } = useShipmentMutations(storeId)
  const error = markShipped.error ?? markDelivered.error ?? cancel.error
  const busy = markShipped.isPending || markDelivered.isPending || cancel.isPending
  const dateLabel = tab === 'delivered' ? 'Delivered' : tab === 'in-transit' ? 'Shipped' : 'Created'

  return (
    <div className="flex flex-col gap-3">
      {error && (
        <p
          role="alert"
          className="rounded-control bg-status-danger-bg px-4 py-3 text-sm text-status-danger"
        >
          {error.message}
        </p>
      )}
      <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <caption className="sr-only">Shipments</caption>
            <thead className="border-b border-border">
              <tr>
                <th className={head}>Shipment</th>
                <th className={head}>Order</th>
                <th className={head}>Carrier</th>
                <th className={`${head} text-right`}>Units</th>
                <th className={head}>{dateLabel}</th>
                {canEdit && tab !== 'delivered' && (
                  <th className={head}>
                    <span className="sr-only">Actions</span>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {shipments.map((shipment) => (
                <tr key={shipment.id} className="border-t border-well first:border-t-0">
                  <th scope="row" className="money px-4 py-3 text-left font-semibold">
                    {shipment.displayNumber}
                  </th>
                  <td className="px-4 py-3">
                    <span className="money block">
                      {shipment.orderNumber !== null ? `#${shipment.orderNumber}` : '\u2013'}
                    </span>
                    {shipment.customerName && (
                      <span className="block text-[13px] text-muted">{shipment.customerName}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {shipment.carrier ?? <span className="text-muted-foreground">Not set</span>}
                    {shipment.trackingUrl && (
                      <a
                        href={shipment.trackingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-[13px]"
                      >
                        Track parcel
                        <span className="sr-only">
                          {' '}
                          {shipment.displayNumber} (opens in a new tab)
                        </span>
                      </a>
                    )}
                  </td>
                  <td className="money px-4 py-3 text-right">{shipment.units}</td>
                  <td className="px-4 py-3 text-muted">{dateFor(shipment, tab)}</td>
                  {canEdit && tab !== 'delivered' && (
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        {tab === 'drafts' && (
                          <>
                            <Button
                              size="sm"
                              variant="ghost"
                              disabled={busy}
                              onClick={() => cancel.mutate(shipment.id)}
                            >
                              Cancel draft
                            </Button>
                            <Button
                              size="sm"
                              disabled={busy}
                              onClick={() => markShipped.mutate(shipment.id)}
                            >
                              Mark shipped
                            </Button>
                          </>
                        )}
                        {tab === 'in-transit' && (
                          <Button
                            size="sm"
                            variant="secondary"
                            disabled={busy}
                            onClick={() => markDelivered.mutate(shipment.id)}
                          >
                            Mark delivered
                          </Button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

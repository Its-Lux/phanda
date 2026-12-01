import { Link } from '@tanstack/react-router'
import { useId, useState } from 'react'

import { Button } from '@/shared/ui/Button'
import { Label } from '@/shared/ui/Label'
import { Modal } from '@/shared/ui/Modal'
import { Textarea } from '@/shared/ui/Textarea'

import { useOrderActions } from '../hooks/useOrderActions'
import { orderActions } from '../lib/orderRules'
import type { OrderDetail } from '../types'

interface OrderActionsBarProps {
  storeId: string
  storeSlug: string
  order: OrderDetail
  canEdit: boolean
}

/**
 * The actions that make sense for the order's status. A blocked action
 * stays visible with its reason, as the design asks. Cancelling asks first.
 */
export function OrderActionsBar({ storeId, storeSlug, order, canEdit }: OrderActionsBarProps) {
  const reasonId = useId()
  const actions = orderActions(order, canEdit)
  const { confirm, markFulfilled, cancel } = useOrderActions(storeId, order.id)
  const [confirmingCancel, setConfirmingCancel] = useState(false)
  const [reason, setReason] = useState('')
  const busy = confirm.isPending || markFulfilled.isPending || cancel.isPending
  const error = confirm.error ?? markFulfilled.error ?? cancel.error

  if (!canEdit) {
    return <p className="text-sm text-muted">View only. Ask an admin to make changes.</p>
  }
  if (actions.closedNote) {
    return <p className="text-sm text-muted">{actions.closedNote}</p>
  }

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-wrap gap-2.5">
        {actions.canConfirm && (
          <Button onClick={() => confirm.mutate()} disabled={busy} isLoading={confirm.isPending}>
            Confirm order
          </Button>
        )}
        {actions.canMarkFulfilled && (
          <Button
            onClick={() => markFulfilled.mutate()}
            disabled={busy}
            isLoading={markFulfilled.isPending}
          >
            Mark fulfilled
          </Button>
        )}
        {actions.canShip && (
          <Link
            to="/manage/$storeSlug/shipments"
            params={{ storeSlug }}
            search={{ order: order.id }}
            className="inline-flex h-10 items-center rounded-control border border-border-strong bg-surface px-4 text-sm font-semibold text-foreground no-underline hover:bg-sand"
          >
            Add shipment
          </Link>
        )}
        {actions.canCancel && (
          <Button variant="ghost" onClick={() => setConfirmingCancel(true)} disabled={busy}>
            Cancel order
          </Button>
        )}
        {actions.cancelBlockedReason && (
          <Button variant="blocked" aria-describedby={`${reasonId}-blocked`}>
            Cancel order
          </Button>
        )}
      </div>
      {actions.cancelBlockedReason && (
        <p id={`${reasonId}-blocked`} className="text-[13px] text-status-pending">
          {actions.cancelBlockedReason}
        </p>
      )}
      {error && (
        <p role="alert" className="text-sm text-status-danger">
          {error.message}
        </p>
      )}

      <Modal
        open={confirmingCancel}
        onClose={() => setConfirmingCancel(false)}
        title={`Cancel order #${order.orderNumber}?`}
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmingCancel(false)}>
              Keep order
            </Button>
            <Button
              variant="destructive"
              isLoading={cancel.isPending}
              onClick={() => cancel.mutate(reason, { onSuccess: () => setConfirmingCancel(false) })}
            >
              Cancel order
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-3">
          <p className="text-sm text-muted">
            Stock goes back on the shelf and any booking on this order is released. This can&apos;t
            be undone.
          </p>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={reasonId}>
              Reason <span className="font-normal text-muted">optional, shown in the history</span>
            </Label>
            <Textarea
              id={reasonId}
              rows={2}
              maxLength={300}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
            />
          </div>
          {cancel.error && (
            <p role="alert" className="text-sm text-status-danger">
              {cancel.error.message}
            </p>
          )}
        </div>
      </Modal>
    </div>
  )
}

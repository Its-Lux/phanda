import { useId, useState } from 'react'

import { centsToInput, formatCents, parseRandToCents } from '@/shared/lib/money'
import { Button } from '@/shared/ui/Button'
import { Input } from '@/shared/ui/Input'
import { Label } from '@/shared/ui/Label'
import { Modal } from '@/shared/ui/Modal'
import { Select } from '@/shared/ui/Select'

import { useRecordRefund } from '../hooks/useRecordRefund'
import type { RefundDueRow } from '../types'

interface RecordRefundDialogProps {
  storeId: string
  refund: RefundDueRow
  onClose: () => void
}

const METHODS = [
  { value: 'eft', label: 'EFT (bank transfer)' },
  { value: 'card', label: 'Card' },
  { value: 'payfast', label: 'PayFast' },
  { value: 'yoco', label: 'Yoco' },
  { value: 'cash', label: 'Cash' },
  { value: 'other', label: 'Other' },
]

/**
 * Records a refund that has already been paid. It doesn't send money, so a
 * reference is required, as in the design.
 */
export function RecordRefundDialog({ storeId, refund, onClose }: RecordRefundDialogProps) {
  const id = useId()
  const record = useRecordRefund(storeId)
  const [amount, setAmount] = useState(centsToInput(refund.dueCents))
  const [reference, setReference] = useState('')
  const [method, setMethod] = useState('eft')
  const [reason, setReason] = useState('Refund owed to the customer')
  const [tried, setTried] = useState(false)

  const cents = parseRandToCents(amount)
  const amountProblem =
    cents === null || cents <= 0
      ? 'Enter the amount refunded, such as 640,00.'
      : cents > refund.dueCents
        ? `That's more than the ${formatCents(refund.dueCents)} owed.`
        : undefined
  const referenceProblem = reference.trim()
    ? undefined
    : 'Add the payment reference, so it can be traced.'
  const reasonProblem = reason.trim() ? undefined : 'Add a short reason.'
  const valid = !amountProblem && !referenceProblem && !reasonProblem

  function submit() {
    setTried(true)
    if (!valid || cents === null) return
    record.mutate(
      { orderId: refund.orderId, amountCents: cents, reference, provider: method, reason },
      { onSuccess: onClose },
    )
  }

  return (
    <Modal
      open
      onClose={onClose}
      size="sm"
      title={`Record refund \u00b7 ${formatCents(refund.dueCents)}`}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={submit} isLoading={record.isPending}>
            Mark refunded
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <p className="text-sm text-muted">
          This records a refund you've already paid to {refund.customerName ?? 'the customer'} for
          order #{refund.orderNumber}. It doesn't send any money.
        </p>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${id}-amount`} required>
            Amount refunded, incl. VAT
          </Label>
          <Input
            id={`${id}-amount`}
            inputMode="decimal"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            error={tried ? amountProblem : undefined}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${id}-method`}>Paid by</Label>
          <Select
            id={`${id}-method`}
            value={method}
            options={METHODS}
            onChange={(event) => setMethod(event.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${id}-reference`} required>
            Reference
          </Label>
          <Input
            id={`${id}-reference`}
            value={reference}
            maxLength={120}
            placeholder="For example PF-RFND-88213"
            onChange={(event) => setReference(event.target.value)}
            error={tried ? referenceProblem : undefined}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${id}-reason`} required>
            Reason
          </Label>
          <Input
            id={`${id}-reason`}
            value={reason}
            maxLength={200}
            onChange={(event) => setReason(event.target.value)}
            error={tried ? reasonProblem : undefined}
          />
        </div>
        {record.error && (
          <p role="alert" className="text-sm text-status-danger">
            {record.error.message}
          </p>
        )}
      </div>
    </Modal>
  )
}

import { SkeletonLoader } from '@/shared/ui/SkeletonLoader'
import { EmptyState, ErrorState } from '@/shared/ui/feedback'

interface ReportStatesProps {
  isPending: boolean
  error: Error | null
  isEmpty: boolean
  emptyMessage: string
  onRetry: () => void
  retrying: boolean
}

/** Loading, error and empty states shared by every report. Returns null when there's data. */
export function ReportStates({
  isPending,
  error,
  isEmpty,
  emptyMessage,
  onRetry,
  retrying,
}: ReportStatesProps) {
  if (isPending) return <SkeletonLoader heights={[96, 44, 44, 44]} label="Loading report" />
  if (error) {
    return (
      <ErrorState
        title="Couldn't load this report"
        message={error.message}
        onRetry={onRetry}
        retrying={retrying}
      />
    )
  }
  if (isEmpty) return <EmptyState title="Nothing in this period" message={emptyMessage} />
  return null
}

import { Badge } from '@/shared/ui/Badge'

import type { ProductStatus } from '../types'

const LABELS: Record<ProductStatus, string> = {
  active: 'Active',
  draft: 'Draft',
  archived: 'Archived',
}

export function ProductStatusBadge({ status }: { status: ProductStatus }) {
  return <Badge variant={status === 'active' ? 'success' : 'neutral'}>{LABELS[status]}</Badge>
}

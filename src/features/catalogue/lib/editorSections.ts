import type { EditorSection } from './productForm'

export const EDITOR_SECTIONS: { id: EditorSection; label: string }[] = [
  { id: 'details', label: 'Details' },
  { id: 'images', label: 'Images' },
  { id: 'variants', label: 'Variants' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'visibility', label: 'Visibility' },
]

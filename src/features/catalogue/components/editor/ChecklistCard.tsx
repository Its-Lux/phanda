import { FaCheck, FaExclamation } from 'react-icons/fa'

import type { ChecklistItem } from '../../lib/productForm'

/** "Before it can stay active": what an active product needs. */
export function ChecklistCard({ items }: { items: ChecklistItem[] }) {
  return (
    <section
      aria-labelledby="checklist-title"
      className="flex flex-col gap-2.5 rounded-card border border-border bg-surface px-5 py-[18px]"
    >
      <h2 id="checklist-title" className="eyebrow">
        Before it can stay active
      </h2>
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <li
            key={item.label}
            className={`flex items-center gap-2.5 text-[13.5px] font-medium ${item.done ? '' : 'text-status-danger'}`}
          >
            <span
              className={`flex size-[18px] shrink-0 items-center justify-center rounded-full ${
                item.done ? 'bg-status-success-bg text-status-success' : 'bg-status-danger-bg'
              }`}
              aria-hidden="true"
            >
              {item.done ? (
                <FaCheck className="size-2.5" />
              ) : (
                <FaExclamation className="size-2.5" />
              )}
            </span>
            {item.label}
            <span className="sr-only">{item.done ? ', done' : ', not done'}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

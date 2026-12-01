import { EDITOR_SECTIONS } from '../../lib/editorSections'
import type { EditorSection } from '../../lib/productForm'

interface SectionNavProps {
  withProblems: Set<EditorSection>
}

/** Jump links down the long page. A red dot marks a section with problems. */
export function SectionNav({ withProblems }: SectionNavProps) {
  return (
    <nav
      aria-label="Product sections"
      className="sticky top-[84px] hidden flex-col gap-0.5 lg:flex"
    >
      {EDITOR_SECTIONS.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className="flex h-9 items-center gap-2 rounded-[9px] px-3 text-sm font-medium text-foreground-soft no-underline hover:bg-surface hover:text-foreground"
        >
          {section.label}
          {withProblems.has(section.id) && (
            <>
              <span className="size-[7px] rounded-full bg-status-danger" aria-hidden="true" />
              <span className="sr-only">(has problems)</span>
            </>
          )}
        </a>
      ))}
    </nav>
  )
}

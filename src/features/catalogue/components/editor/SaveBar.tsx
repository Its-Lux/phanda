interface SaveBarProps {
  problemCount: number
  saving: boolean
  isNew: boolean
  onDiscard: () => void
  onSave: () => void
}

/**
 * Sticks to the bottom of the screen while there are unsaved changes. On
 * small screens it sits above the bottom tabs.
 */
export function SaveBar({ problemCount, saving, isNew, onDiscard, onSave }: SaveBarProps) {
  const blocked = problemCount > 0
  return (
    <div
      role="region"
      aria-label="Save changes"
      className="sticky bottom-[calc(3.5rem+env(safe-area-inset-bottom,0px))] z-20 flex flex-wrap items-center gap-2.5 bg-foreground px-4 py-3.5 text-background sm:px-9 lg:bottom-0"
    >
      <span className="size-2 rounded-full bg-status-danger-bg" aria-hidden="true" />
      <p className="text-sm font-medium" aria-live="polite">
        {isNew ? 'New product' : 'Unsaved changes'}
        {blocked && ` \u00b7 ${problemCount} ${problemCount === 1 ? 'problem' : 'problems'} to fix`}
      </p>
      <div className="ml-auto flex gap-2.5">
        <button
          type="button"
          onClick={onDiscard}
          disabled={saving}
          className="h-[38px] rounded-control border border-background/30 px-4 text-sm font-semibold disabled:opacity-50"
        >
          Discard
        </button>
        <button
          type="button"
          onClick={onSave}
          disabled={saving || blocked}
          aria-busy={saving || undefined}
          className="h-[38px] rounded-control bg-surface px-4 text-sm font-semibold text-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Save product'}
        </button>
      </div>
    </div>
  )
}

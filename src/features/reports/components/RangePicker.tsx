import { useNavigate } from '@tanstack/react-router'
import { useId, useState } from 'react'

import { PRESET_LABELS } from '../lib/ranges'
import type { DateRange, Grouping, RangePreset, ReportsSearch } from '../types'

interface RangePickerProps {
  storeSlug: string
  search: ReportsSearch
  range: DateRange
  grouping: Grouping
  showGrouping: boolean
  timeZone: string
}

const control =
  'h-9 rounded-control border border-input bg-surface px-3 text-[13px] font-semibold text-foreground'
const PRESETS = Object.keys(PRESET_LABELS) as RangePreset[]

/**
 * Preset ranges apply straight away; a custom range applies on "Apply", so
 * nothing is fetched for a half-typed date. Everything lives in the URL.
 */
export function RangePicker({
  storeSlug,
  search,
  range,
  grouping,
  showGrouping,
  timeZone,
}: RangePickerProps) {
  const navigate = useNavigate()
  const id = useId()
  const preset = search.range ?? 'this-month'
  const [custom, setCustom] = useState(preset === 'custom')
  const [from, setFrom] = useState(range.from)
  const [to, setTo] = useState(range.to)
  const invalid = !from || !to || from > to

  function go(next: ReportsSearch) {
    void navigate({ to: '/manage/$storeSlug/reports', params: { storeSlug }, search: next })
  }

  return (
    <div className="flex flex-wrap items-end gap-2.5">
      <div className="flex flex-col gap-1">
        <label htmlFor={`${id}-preset`} className="text-[12.5px] font-semibold text-muted">
          Dates
        </label>
        <select
          id={`${id}-preset`}
          className={control}
          value={custom ? 'custom' : preset}
          onChange={(event) => {
            const value = event.target.value as RangePreset
            if (value === 'custom') {
              setCustom(true)
              return
            }
            setCustom(false)
            go({
              ...search,
              range: value === 'this-month' ? undefined : value,
              from: undefined,
              to: undefined,
            })
          }}
        >
          {PRESETS.map((value) => (
            <option key={value} value={value}>
              {PRESET_LABELS[value]}
            </option>
          ))}
        </select>
      </div>

      {custom && (
        <form
          className="flex flex-wrap items-end gap-2.5"
          onSubmit={(event) => {
            event.preventDefault()
            if (!invalid) go({ ...search, range: 'custom', from, to })
          }}
        >
          <div className="flex flex-col gap-1">
            <label htmlFor={`${id}-from`} className="text-[12.5px] font-semibold text-muted">
              From
            </label>
            <input
              id={`${id}-from`}
              type="date"
              className={control}
              value={from}
              max={to}
              onChange={(event) => setFrom(event.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor={`${id}-to`} className="text-[12.5px] font-semibold text-muted">
              To
            </label>
            <input
              id={`${id}-to`}
              type="date"
              className={control}
              value={to}
              min={from}
              onChange={(event) => setTo(event.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={invalid}
            className="h-9 rounded-control bg-accent px-4 text-[13px] font-semibold text-accent-foreground disabled:opacity-50"
          >
            Apply
          </button>
        </form>
      )}

      {showGrouping && (
        <div className="flex flex-col gap-1">
          <label htmlFor={`${id}-group`} className="text-[12.5px] font-semibold text-muted">
            Group by
          </label>
          <select
            id={`${id}-group`}
            className={control}
            value={grouping}
            onChange={(event) => go({ ...search, group: event.target.value as Grouping })}
          >
            <option value="day">Day</option>
            <option value="week">Week</option>
            <option value="month">Month</option>
          </select>
        </div>
      )}
      <p className="pb-2 text-[12.5px] text-muted">Dates in {timeZone}</p>
    </div>
  )
}

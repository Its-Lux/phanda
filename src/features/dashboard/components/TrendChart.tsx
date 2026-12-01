import { formatCents } from '@/shared/lib/money'

interface TrendChartProps {
  /** One value per period, oldest first. */
  current: number[]
  previous: number[]
  labels: string[]
  /** Read out by screen readers instead of the drawing. */
  summary: string
}

const WIDTH = 640
const HEIGHT = 200
const PAD = { top: 12, right: 8, bottom: 26, left: 8 }

function pathFor(values: number[], max: number, count: number): string {
  const innerWidth = WIDTH - PAD.left - PAD.right
  const innerHeight = HEIGHT - PAD.top - PAD.bottom
  const step = count > 1 ? innerWidth / (count - 1) : 0
  return values
    .map((value, index) => {
      const x = PAD.left + index * step
      const y = PAD.top + innerHeight - (max === 0 ? 0 : (value / max) * innerHeight)
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
}

/**
 * A light two-line chart: this period solid, the previous period dashed.
 * Drawn as SVG with the theme's colours, so it follows light and dark mode.
 * Screen readers get the summary and a table of the same figures.
 */
export function TrendChart({ current, previous, labels, summary }: TrendChartProps) {
  const count = Math.max(current.length, previous.length, 2)
  const max = Math.max(1, ...current, ...previous)
  const tickEvery = Math.max(1, Math.ceil(labels.length / 5))
  const innerWidth = WIDTH - PAD.left - PAD.right
  const step = count > 1 ? innerWidth / (count - 1) : 0

  return (
    <figure className="flex flex-col gap-2">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={summary}
        className="h-auto w-full"
        preserveAspectRatio="none"
      >
        <line
          x1={PAD.left}
          x2={WIDTH - PAD.right}
          y1={HEIGHT - PAD.bottom}
          y2={HEIGHT - PAD.bottom}
          className="stroke-border"
          strokeWidth={1}
        />
        <path
          d={pathFor(previous, max, count)}
          fill="none"
          className="stroke-muted-foreground"
          strokeWidth={2}
          strokeDasharray="5 5"
        />
        <path
          d={pathFor(current, max, count)}
          fill="none"
          className="stroke-accent"
          strokeWidth={2.5}
        />
        {labels.map((label, index) =>
          index % tickEvery === 0 || index === labels.length - 1 ? (
            <text
              key={label + index}
              x={PAD.left + index * step}
              y={HEIGHT - 8}
              textAnchor={index === 0 ? 'start' : index === labels.length - 1 ? 'end' : 'middle'}
              className="fill-muted-foreground text-[11px]"
            >
              {label}
            </text>
          ) : null,
        )}
      </svg>
      <figcaption className="flex flex-wrap gap-4 text-[12.5px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-0.5 w-4 bg-accent" aria-hidden="true" /> This period, excl. VAT
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="h-0 w-4 border-t-2 border-dashed border-muted-foreground"
            aria-hidden="true"
          />{' '}
          Previous period
        </span>
      </figcaption>
      <table className="sr-only">
        <caption>Sales by period, excl. VAT</caption>
        <thead>
          <tr>
            <th scope="col">Period</th>
            <th scope="col">This period</th>
            <th scope="col">Previous period</th>
          </tr>
        </thead>
        <tbody>
          {labels.map((label, index) => (
            <tr key={label + index}>
              <th scope="row">{label}</th>
              <td>{formatCents(current[index] ?? 0)}</td>
              <td>{formatCents(previous[index] ?? 0)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}

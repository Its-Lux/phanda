interface SkeletonLoaderProps {
  /** One bar per entry. Match real row heights so the page doesn't jump. */
  heights: number[]
  /** Read by screen readers instead of the bars. */
  label?: string
}

export function SkeletonLoader({ heights, label = 'Loading' }: SkeletonLoaderProps) {
  return (
    <div role="status" aria-label={label} className="flex w-full flex-col gap-2">
      {heights.map((h, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="w-full animate-pulse rounded-control bg-well"
          style={{ height: `${h}px` }}
        />
      ))}
    </div>
  )
}

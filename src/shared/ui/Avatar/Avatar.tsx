import { initials } from '@/shared/lib/text'

export type AvatarTone = 'store' | 'surface'
export type AvatarShape = 'circle' | 'square'

interface AvatarProps {
  /** A name or email; the avatar shows its initials. */
  name: string
  /** Pixel size; the text scales with it. */
  size?: number
  /** store: the store's accent (set with storeAccentStyle). surface: light tile. */
  tone?: AvatarTone
  shape?: AvatarShape
  className?: string
}

const toneClasses: Record<AvatarTone, string> = {
  store: 'bg-store text-store-foreground font-sans font-semibold',
  surface: 'bg-surface text-accent font-display',
}

/** Initials in a tile. Decorative: the name is always shown or labelled nearby. */
export function Avatar({
  name,
  size = 34,
  tone = 'store',
  shape = 'circle',
  className = '',
}: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center ${
        shape === 'circle' ? 'rounded-full' : 'rounded-[7px]'
      } ${toneClasses[tone]} ${className}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.4) }}
    >
      {initials(name)}
    </span>
  )
}

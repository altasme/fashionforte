import { LOGO, MARK_LEFT, MARK_RIGHT, WORDMARK } from './brandPaths'

type Variant = 'mark' | 'logo' | 'wordmark' | 'mark-left' | 'mark-right'
const BOX: Record<Variant, string> = {
  mark: '0 0 360 360',
  logo: '0 0 360 461',
  wordmark: '0 0 360 69',
  'mark-left': '0 0 180 360',
  'mark-right': '180 0 180 360',
}
const PATHS: Record<Variant, string[]> = {
  mark: [MARK_LEFT, MARK_RIGHT],
  logo: [LOGO],
  wordmark: [WORDMARK],
  'mark-left': [MARK_LEFT],
  'mark-right': [MARK_RIGHT],
}

/** The Fashion Forte mark as vector (traced from the client's logo), coloured by currentColor. */
export function Logo({ variant = 'mark', className, label }: { variant?: Variant; className?: string; label?: string }) {
  const [, , w, h] = BOX[variant].split(' ').map(Number)
  return (
    <svg
      className={`logo-svg ${className ?? ''}`}
      viewBox={BOX[variant]}
      style={{ aspectRatio: `${w} / ${h}` }}
      fill="currentColor"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {PATHS[variant].map((d, i) => <path key={i} d={d} />)}
    </svg>
  )
}

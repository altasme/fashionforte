type Variant = 'mark' | 'logo' | 'wordmark' | 'mark-left' | 'mark-right'
const SRC: Record<Variant, string> = {
  mark: '/images/brand/ff-mark.png',
  logo: '/images/brand/ff-logo.png',
  wordmark: '/images/brand/ff-wordmark.png',
  'mark-left': '/images/brand/ff-mark-left.png',
  'mark-right': '/images/brand/ff-mark-right.png',
}
const RATIO: Record<Variant, number> = { mark: 1, logo: 360 / 461, wordmark: 360 / 69, 'mark-left': 179 / 360, 'mark-right': 181 / 360 }

export function Logo({ variant = 'mark', className, label }: { variant?: Variant; className?: string; label?: string }) {
  return (
    <span
      className={`logo-mask ${className ?? ''}`}
      style={{ ['--src' as string]: `url(${SRC[variant]})`, aspectRatio: String(RATIO[variant]) }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  )
}

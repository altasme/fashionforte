import type { ImageRef } from '../types/content'
import { imageSet } from '../lib/images'

type Props = {
  image: ImageRef
  sizes: string
  className?: string
  eager?: boolean
  style?: React.CSSProperties
} & Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'sizes' | 'alt' | 'width' | 'height'>

export function Picture({ image, sizes, className, eager, style, ...rest }: Props) {
  const set = imageSet(image.id)
  const pos = image.focal ? `${image.focal.x * 100}% ${image.focal.y * 100}%` : undefined
  return (
    <img
      {...rest}
      src={set.src}
      srcSet={set.srcSet}
      sizes={sizes}
      width={set.width}
      height={set.height}
      alt={image.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
      style={{ objectPosition: pos, ...style }}
    />
  )
}

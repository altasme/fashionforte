import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import type { ImageRef } from '../types/content'
import { Picture } from './Picture'
import { ensureGsap, prefersReducedMotion } from '../motion/gsap'

type Props = { image: ImageRef; caption: string; line?: string }

/** A full-bleed photograph between chapters. It drifts slower than the page on larger screens. */
export function Plate({ image, caption, line }: Props) {
  const scope = useRef<HTMLElement>(null)
  useGSAP(() => {
    if (prefersReducedMotion()) return
    const { gsap } = ensureGsap()
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px)', () => {
      gsap.fromTo(scope.current!.querySelector('img'), { yPercent: -9 }, {
        yPercent: 9, ease: 'none',
        scrollTrigger: { trigger: scope.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
    return () => mm.revert()
  }, { scope })
  return (
    <figure ref={scope} className="plate" data-theme="stage">
      <div className="plate-media">
        <Picture image={image} sizes="100vw" />
      </div>
      {line && <p className="plate-line display" aria-hidden="true">{line}</p>}
      <figcaption className="plate-cap runhead">
        <span>{caption}</span>
        {image.credit && <span>Photo: {image.credit}</span>}
      </figcaption>
    </figure>
  )
}

import { ensureGsap, prefersReducedMotion } from './gsap'
import { DUR, EASE } from './tokens'

/** Fade-up for text, word rises for split headings, and a rising-curtain clip for images. */
export function revealWithin(root: HTMLElement) {
  if (prefersReducedMotion()) return
  const { gsap, ScrollTrigger } = ensureGsap()
  const texts = root.querySelectorAll<HTMLElement>('[data-reveal]')
  const imgs = root.querySelectorAll<HTMLElement>('[data-reveal-img]')
  const heads = root.querySelectorAll<HTMLElement>('[data-split]')
  gsap.set(texts, { y: 18 })
  ScrollTrigger.batch(texts, {
    start: 'top 88%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: DUR.text, ease: EASE.editorial, stagger: 0.07 }),
  })
  heads.forEach((h) => {
    gsap.fromTo(h.querySelectorAll('.w > span'), { yPercent: 105, y: 0 }, {
      yPercent: 0, y: 0, duration: 1.1, ease: EASE.editorial, stagger: 0.06,
      scrollTrigger: { trigger: h, start: 'top 88%', once: true },
    })
  })
  ScrollTrigger.batch(imgs, {
    start: 'top 90%',
    once: true,
    onEnter: (els) =>
      els.forEach((el, i) => {
        const img = el.querySelector('img')
        gsap.to(el, { clipPath: 'inset(0% 0 0 0)', duration: DUR.image, ease: 'expo.inOut', delay: i * 0.08 })
        if (img) gsap.fromTo(img, { scale: 1.12 }, { scale: 1, duration: DUR.image * 1.4, ease: EASE.editorial, delay: i * 0.08, clearProps: 'transform' })
      }),
  })
}

/** Grows a line with scroll progress through a section (the runway edge). */
export function runwayEdge(root: HTMLElement, line: HTMLElement) {
  if (prefersReducedMotion()) return
  const { gsap } = ensureGsap()
  gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top 70%', end: 'bottom 80%', scrub: true } })
}

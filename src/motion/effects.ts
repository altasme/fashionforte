import { ensureGsap, finePointer, prefersReducedMotion } from './gsap'

/**
 * Sitewide decorative effects (spec 10.8). Each one is optional: nothing on the page
 * can only be reached through it, and none runs on touch or under reduced motion.
 */
export function startEffects(): () => void {
  if (prefersReducedMotion() || !finePointer()) return () => {}
  const { gsap } = ensureGsap()
  const off: Array<() => void> = []
  const on = <K extends keyof DocumentEventMap>(t: EventTarget, type: K | string, fn: (e: never) => void, opts?: AddEventListenerOptions) => {
    t.addEventListener(type, fn as EventListener, opts)
    off.push(() => t.removeEventListener(type, fn as EventListener, opts))
  }

  // 1. Cursor label over photographs and the video ("View", "Play").
  const cursor = document.createElement('div')
  cursor.className = 'cursor'
  cursor.setAttribute('aria-hidden', 'true')
  cursor.innerHTML = '<span></span>'
  document.body.appendChild(cursor)
  off.push(() => cursor.remove())
  const label = cursor.firstElementChild as HTMLSpanElement
  const cx = gsap.quickTo(cursor, 'x', { duration: 0.45, ease: 'power3' })
  const cy = gsap.quickTo(cursor, 'y', { duration: 0.45, ease: 'power3' })
  let shown = false
  on(window, 'pointermove', (e: PointerEvent) => {
    cx(e.clientX)
    cy(e.clientY)
    const t = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
    const want = !!t
    if (t) label.textContent = t.dataset.cursor ?? ''
    if (want !== shown) {
      shown = want
      gsap.to(cursor, { scale: want ? 1 : 0, opacity: want ? 1 : 0, duration: 0.35, ease: 'power3.out' })
    }
  }, { passive: true })
  gsap.set(cursor, { scale: 0, opacity: 0, xPercent: -50, yPercent: -50 })

  // 2. Magnetic primary actions: they lean a few pixels toward the pointer.
  document.querySelectorAll<HTMLElement>('.btn, .pill').forEach((el) => {
    const mx = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' })
    const my = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })
    on(el, 'pointermove', (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      mx(((e.clientX - r.left) / r.width - 0.5) * 10)
      my(((e.clientY - r.top) / r.height - 0.5) * 8)
    })
    on(el, 'pointerleave', () => { mx(0); my(0) })
  })

  // 3. Stage spotlight: a soft pool of light follows the pointer on dark chapters.
  let raf = 0
  let last: PointerEvent | null = null
  on(document, 'pointermove', (e: PointerEvent) => {
    last = e
    if (raf) return
    raf = requestAnimationFrame(() => {
      raf = 0
      const s = (last?.target as HTMLElement | null)?.closest<HTMLElement>('.spot')
      if (!s || !last) return
      const r = s.getBoundingClientRect()
      s.style.setProperty('--sx', `${last.clientX - r.left}px`)
      s.style.setProperty('--sy', `${last.clientY - r.top}px`)
    })
  }, { passive: true })
  document.documentElement.classList.add('fx')
  off.push(() => document.documentElement.classList.remove('fx'))

  return () => off.forEach((f) => f())
}

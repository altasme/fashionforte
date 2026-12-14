import { useRef, useState, useLayoutEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight } from 'lucide-react'
import { COPY, CONTACT, getGallery } from '../content/getContent'
import { Picture } from '../components/Picture'
import { Split } from '../components/Split'
import { Viewer } from '../components/Viewer'
import { revealWithin } from '../motion/reveals'
import { ensureGsap, prefersReducedMotion } from '../motion/gsap'
import { track } from '../lib/analytics'

const useIso = typeof window === 'undefined' ? () => {} : useLayoutEffect

export function GallerySection() {
  const { items, categories } = getGallery()
  const scope = useRef<HTMLElement>(null)
  const flipState = useRef<unknown>(null)
  const [cat, setCat] = useState<string>('all')
  const [viewer, setViewer] = useState<number | null>(null)
  const shown = cat === 'all' ? items : items.filter((i) => i.category === cat)

  useGSAP(() => revealWithin(scope.current!), { scope })

  // Gallery filter: Flip records where each photograph was and glides it to its new place.
  useIso(() => {
    if (!flipState.current) return
    const { Flip } = ensureGsap()
    Flip.from(flipState.current as ReturnType<typeof Flip.getState>, {
      duration: 0.7, ease: 'power3.inOut', absolute: true, nested: true,
      onEnter: (els) => ensureGsap().gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.15 }),
      onLeave: (els) => ensureGsap().gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.35 }),
    })
    flipState.current = null
  }, [cat])

  const choose = (id: string) => {
    if (id === cat) return
    if (!prefersReducedMotion()) {
      const { Flip } = ensureGsap()
      flipState.current = Flip.getState(scope.current!.querySelectorAll('.g-item'))
    }
    setCat(id)
    track('archive_filter', { category: id })
  }

  const filters = [{ id: 'all', label: COPY.archive.all, n: items.length }, ...categories.map((c) => ({ ...c, n: items.filter((i) => i.category === c.id).length }))]

  return (
    <section ref={scope} id="archive" className="section paper" data-theme="paper" aria-labelledby="archive-title">
      <div className="wrap">
        <div className="g-head">
          <Split id="archive-title" className="display h2" text={COPY.archive.heading} />
          <p className="body measure" data-reveal>{COPY.archive.intro}</p>
        </div>
        <div className="g-filters" role="group" aria-label="Choose a shelf" data-reveal>
          {filters.map((f) => (
            <button key={f.id} type="button" className="g-filter runhead" aria-pressed={cat === f.id} onClick={() => choose(f.id)}>
              {f.label}<sup className="num">{f.n}</sup>
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">{shown.length} {COPY.archive.countLabel}</p>
        <ul className="g-grid">
          {shown.map((g, i) => (
            <li key={g.image.id} className="g-item" data-flip-id={g.image.id}>
              <button type="button" className="g-btn" data-cursor="View" onClick={() => { setViewer(i); track('viewer_open', { look: g.image.id }) }} aria-label={[g.caption, g.label].filter(Boolean).join(' ')}>
                <div className="frame zoom">
                  <Picture image={g.image} sizes="(min-width: 1280px) 24vw, (min-width: 768px) 32vw, 46vw" />
                </div>
                <span className="g-cap">
                  <span className="g-c">{g.caption}</span>
                  {g.label && <span className="runhead g-l">{g.label}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <a className="tlink g-more" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">
          {COPY.archive.more}
          <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
      {viewer !== null && (
        <Viewer items={shown.map((g) => ({ image: g.image, caption: g.caption }))} index={viewer} onIndex={setViewer} onClose={() => setViewer(null)} label="Photograph" />
      )}
    </section>
  )
}

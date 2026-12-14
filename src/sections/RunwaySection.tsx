import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { COPY, getEvents, getShow } from '../content/getContent'
import { CtaLink } from '../components/CtaLink'
import { Picture } from '../components/Picture'
import { Split } from '../components/Split'
import { Viewer } from '../components/Viewer'
import { revealWithin } from '../motion/reveals'
import { ensureGsap, prefersReducedMotion } from '../motion/gsap'
import { track } from '../lib/analytics'

const pad = (n: number) => String(n).padStart(2, '0')

export function RunwaySection() {
  const show = getShow()
  const events = getEvents()
  const scope = useRef<HTMLElement>(null)
  const [viewer, setViewer] = useState<number | null>(null)

  useGSAP(() => {
    revealWithin(scope.current!)
    if (prefersReducedMotion()) return
    const { gsap } = ensureGsap()
    const root = scope.current!
    const walk = root.querySelector<HTMLElement>('.walk')!
    const frames = root.querySelectorAll<HTMLElement>('.walk-frame')
    const counter = root.querySelector<HTMLElement>('.walk-count b')
    const bar = root.querySelector<HTMLElement>('.walk-bar i')
    // Scroll is the walk: each frame of the same look takes over as the model comes closer.
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: walk, start: 'top top', end: 'bottom bottom', scrub: 0.6,
        onUpdate: (st) => {
          const i = Math.min(frames.length - 1, Math.floor(st.progress * frames.length))
          if (counter) counter.textContent = pad(i + 1)
          if (bar) bar.style.transform = `scaleX(${st.progress})`
        },
      },
    })
    frames.forEach((f, i) => {
      const img = f.querySelector('img')
      if (i > 0) tl.fromTo(f, { opacity: 0 }, { opacity: 1, duration: 0.35 }, i - 0.35)
      if (img) tl.fromTo(img, { scale: 1 }, { scale: 1.07, duration: 1 }, i)
    })
  }, { scope })

  const items = [
    ...show.walk.map((image, i) => ({ image, caption: `${show.walkCaption} · ${pad(i + 1)}` })),
    { image: show.bow, caption: COPY.show.bowCaption },
    { image: show.curtainCall, caption: COPY.show.curtainCaption },
  ]
  const open = (i: number) => { setViewer(i); track('viewer_open', { look: String(i + 1) }) }

  return (
    <section ref={scope} id="show" className="section paper runway" data-theme="paper" aria-labelledby="show-title">
      <div className="wrap runway-head">
        <Split id="show-title" className="display h2" text={`${COPY.show.heading}: Series ${show.numeral}`} />
        <p className="runhead runway-meta" data-reveal>
          <span>{show.date}</span><span>{show.venue}</span><span>Directed by Audie Espino</span>
        </p>
        <p className="lead measure" data-reveal>{show.summary}</p>
      </div>

      <div className="walk" style={{ '--n': show.walk.length } as React.CSSProperties}>
        <div className="walk-sticky">
          <div className="walk-stage">
            {show.walk.map((img, i) => (
              <button
                key={img.id}
                type="button"
                className="walk-frame"
                onClick={() => open(i)}
                data-cursor="View"
                aria-label={`Open frame ${pad(i + 1)} of the closing walk`}
              >
                <Picture image={img} sizes="(min-width: 1024px) 34vw, 86vw" eager={i < 2} />
              </button>
            ))}
          </div>
          <div className="walk-side">
            <p className="runhead walk-label">{COPY.show.walkLabel}</p>
            <p className="walk-count display num" aria-hidden="true"><b>01</b><span>/{pad(show.walk.length)}</span></p>
            <p className="walk-cap display">{show.walkCaption}</p>
            <div className="walk-bar" aria-hidden="true"><i /></div>
            <p className="walk-hint runhead">{COPY.show.walkHint}</p>
            <dl className="credits-list">
              {show.credits.map((c) => (
                <div key={c.role}>
                  <dt className="runhead">{c.role}</dt>
                  <dd className="display">{c.name}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="wrap bows">
        <figure className="bow-1">
          <button type="button" className="frame zoom block w-full" data-reveal-img data-cursor="View" onClick={() => open(show.walk.length)} aria-label={`${COPY.show.bowCaption}, open photograph`}>
            <Picture image={show.bow} sizes="(min-width: 1024px) 30vw, 70vw" />
          </button>
          <figcaption className="runhead fcap">{COPY.show.bowCaption}</figcaption>
        </figure>
        <figure className="bow-2">
          <button type="button" className="frame zoom block w-full" data-reveal-img data-cursor="View" onClick={() => open(show.walk.length + 1)} aria-label={`${COPY.show.curtainCaption}, open photograph`}>
            <Picture image={show.curtainCall} sizes="(min-width: 1024px) 58vw, 92vw" />
          </button>
          <figcaption className="runhead fcap">{COPY.show.curtainCaption} · Series {show.numeral}</figcaption>
        </figure>
      </div>

      <div className="wrap next">
        <div className="next-card" data-reveal>
          <p className="next-no display num">{show.next.numeral}</p>
          <div>
            <p className="runhead next-k">Series {show.next.numeral}</p>
            <p className="next-format display">{show.next.format}</p>
            <p className="body measure">{show.next.text}</p>
          </div>
        </div>
        <div className="next-show" data-reveal>
          <h3 className="display">{COPY.show.nextShowHeading}</h3>
          {events.length ? (
            <ul>{events.map((e) => <li key={e.id} className="display">{e.title}</li>)}</ul>
          ) : (
            <p className="body">{COPY.show.nextShowFallback}</p>
          )}
          <CtaLink id="show-follow" variant="link" cta={{ mode: 'follow', label: 'Follow Fashion Forte' }} />
        </div>
      </div>

      {viewer !== null && <Viewer items={items} index={viewer} onIndex={setViewer} onClose={() => setViewer(null)} />}
    </section>
  )
}

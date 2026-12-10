import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { COPY, getEvents, getShow } from '../content/getContent'
import { CtaLink } from '../components/CtaLink'
import { Picture } from '../components/Picture'
import { Viewer } from '../components/Viewer'
import { revealWithin } from '../motion/reveals'
import { track } from '../lib/analytics'

const SIZES = {
  tall: '(min-width: 1024px) 40vw, 92vw',
  small: '(min-width: 1024px) 20vw, 78vw',
  wide: '(min-width: 1024px) 56vw, 92vw',
}

export function OrderOfShowSection() {
  const show = getShow()
  const events = getEvents()
  const scope = useRef<HTMLElement>(null)
  const [viewer, setViewer] = useState<number | null>(null)
  useGSAP(() => revealWithin(scope.current!), { scope })

  const items = [...show.looks.map((l) => ({ image: l.image, caption: l.caption })), show.curtainCall]

  return (
    <section ref={scope} id="show" className="section paper" data-theme="paper" aria-labelledby="show-title">
      <div className="wrap show-grid">
        <aside className="show-aside">
          <h2 id="show-title" className="display h2" data-reveal>{COPY.show.heading}</h2>
          <div className="show-meta runhead" data-reveal>
            <span><strong>{show.numeral ? `Series ${show.numeral}` : COPY.show.seriesFallback}</strong>{show.date ? ` · ${show.date}` : ''}</span>
            <span>{show.venue}, Ortigas Center</span>
          </div>
          <div className="credits" data-reveal>
            <Picture image={show.creditsImage} sizes="96px" />
            <div>
              {show.credits.map((c) => (
                <p key={c.role} className="display text-[22px] leading-tight">
                  <span className="runhead mb-1 block text-[color:var(--mute-paper)]">{c.role}</span>
                  {c.name}
                </p>
              ))}
            </div>
          </div>
          <div className="next-show" data-reveal>
            {events.length ? (
              <>
                <h3 className="display">{COPY.show.nextShowHeading}</h3>
                <ul>{events.map((e) => <li key={e.id} className="display text-[26px]">{e.title}</li>)}</ul>
              </>
            ) : (
              <h3 className="display">{COPY.show.nextShowFallback}</h3>
            )}
            <CtaLink id="show-follow" variant="link" cta={{ mode: 'follow', label: 'Follow Fashion Forte' }} />
          </div>
        </aside>

        <div>
          <ol className="looks" aria-label="Looks from the latest show">
            {show.looks.map((l, i) => (
              <li key={l.id} className={`look look-${l.span}`}>
                <button
                  type="button"
                  className="block w-full text-left"
                  onClick={() => { setViewer(i); track('viewer_open', { look: String(l.number) }) }}
                  aria-label={`Open look ${String(l.number).padStart(2, '0')}: ${l.caption}`}
                >
                  <div className="look-frame" data-reveal-img>
                    <Picture image={l.image} sizes={SIZES[l.span]} />
                  </div>
                  <div className="look-cap" data-reveal>
                    <span className="look-no num">{String(l.number).padStart(2, '0')}</span>
                    <span className="look-text">{l.caption}</span>
                  </div>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <figure className="wrap curtain-call">
        <button type="button" className="block w-full" onClick={() => setViewer(items.length - 1)} aria-label="Open the curtain call photograph">
          <div className="frame" data-reveal-img>
            <Picture image={show.curtainCall.image} sizes="100vw" />
          </div>
        </button>
        <figcaption className="caption-row runhead">
          <span>{show.curtainCall.caption}</span>
          <span>Photo: {show.curtainCall.image.credit}</span>
        </figcaption>
      </figure>

      {viewer !== null && <Viewer items={items} index={viewer} onIndex={setViewer} onClose={() => setViewer(null)} />}
    </section>
  )
}

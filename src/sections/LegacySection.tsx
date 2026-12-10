import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { COPY, getEras } from '../content/getContent'
import { Picture } from '../components/Picture'
import { Split } from '../components/Split'
import { revealWithin, runwayEdge } from '../motion/reveals'
import { ensureGsap, prefersReducedMotion } from '../motion/gsap'
import { scrollToHash } from '../motion/lenis'

export function LegacySection() {
  const eras = getEras()
  const scope = useRef<HTMLElement>(null)
  const edge = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    const root = scope.current!
    revealWithin(root)
    runwayEdge(root, edge.current!)
    const { gsap, ScrollTrigger } = ensureGsap()
    // The rail marks the page being read. Class changes only, no React state per frame.
    const links = root.querySelectorAll<HTMLElement>('.rail a')
    root.querySelectorAll<HTMLElement>('.era').forEach((era, i) => {
      ScrollTrigger.create({
        trigger: era, start: 'top 45%', end: 'bottom 45%',
        onToggle: (st) => { if (st.isActive) links.forEach((l, j) => l.toggleAttribute('data-on', i === j)) },
      })
    })
    if (prefersReducedMotion()) return
    root.querySelectorAll<HTMLElement>('.era-yr').forEach((y) => {
      gsap.fromTo(y, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: y, start: 'top 85%', once: true } })
    })
  }, { scope })

  return (
    <section ref={scope} id="legacy" className="section stage spot legacy" data-theme="stage" aria-labelledby="legacy-title">
      <div className="edge" aria-hidden="true"><span ref={edge} /></div>
      <div className="wrap">
        <Split id="legacy-title" className="display h2" text={COPY.legacy.heading} />
        <p className="lead-stage measure" data-reveal>{COPY.legacy.intro}</p>

        <div className="legacy-grid">
          <nav className="rail runhead num" aria-label="Years">
            {eras.map((e) => (
              <a key={e.id} href={`#${e.id}`} onClick={(ev) => { ev.preventDefault(); scrollToHash(`#${e.id}`) }}>
                {e.year}
              </a>
            ))}
          </nav>
          <ol className="eras">
            {eras.map((e) => (
              <li key={e.id} id={e.id} className={`era${e.emphasis ? ' era-gold' : ''}${e.text.length === 1 && !e.images.length && !e.rows.length ? ' era-short' : ''}`}>
                <div className="era-yr-wrap"><p className="era-yr display num">{e.year}</p></div>
                <div className="era-body">
                  <h3 className="era-t display" data-reveal>{e.title}</h3>
                  {e.text.map((t) => <p key={t.slice(0, 24)} className="era-p" data-reveal>{t}</p>)}
                  {e.aside && (
                    <aside className="era-aside" data-reveal>
                      <p className="runhead">{e.aside.label}</p>
                      <p>{e.aside.text}</p>
                    </aside>
                  )}
                  {e.rows.length > 0 && (
                    <div className="era-series" data-reveal>
                      <p className="runhead era-series-k">{COPY.legacy.seriesLabel}</p>
                      <ul>
                        {e.rows.map((s) => (
                          <li key={s.id}>
                            <span className="sr-n display">{s.numeral}</span>
                            <span className="sr-d runhead num">{s.date} · {s.venue}</span>
                            <span className="sr-note">{s.note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {e.images.length > 0 && (
                    <div className={`era-imgs n${e.images.length}`}>
                      {e.images.map((i) => (
                        <figure key={i.image.id}>
                          <div className="frame zoom" data-reveal-img>
                            <Picture image={i.image} sizes="(min-width: 1024px) 26vw, 60vw" />
                          </div>
                          <figcaption className="fcap-stage">{i.caption}</figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

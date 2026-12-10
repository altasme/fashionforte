import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { COPY, CONTACT, FAQ, FORTES, SHOW_NIGHT } from '../content/getContent'
import { CtaLink } from '../components/CtaLink'
import { Picture } from '../components/Picture'
import { Split } from '../components/Split'
import { revealWithin } from '../motion/reveals'
import { ensureGsap, prefersReducedMotion } from '../motion/gsap'

export function JoinSection() {
  const scope = useRef<HTMLElement>(null)
  const [active, setActive] = useState(FORTES[0].id)
  const [ready, setReady] = useState(false) // without script every answer stays visible
  useEffect(() => setReady(true), [])
  useGSAP(() => revealWithin(scope.current!), { scope })

  useGSAP(() => {
    if (!ready || prefersReducedMotion()) return
    const { gsap } = ensureGsap()
    const panel = scope.current!.querySelector(`#forte-${active}`)
    if (!panel) return
    gsap.fromTo(panel.querySelectorAll('.f-anim'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'expo.out' })
    gsap.fromTo(panel.querySelector('.f-img img'), { scale: 1.08 }, { scale: 1, duration: 1.2, ease: 'expo.out' })
  }, { scope, dependencies: [active, ready] })

  return (
    <section ref={scope} id="join" className="section stage spot" data-theme="stage" aria-labelledby="join-title">
      <div className="wrap">
        <div className="join-head">
          <Split id="join-title" className="display h2" text={COPY.join.heading} />
          <p className="join-q display" data-reveal>{COPY.join.question}</p>
          <p className="lead-stage measure" data-reveal>{COPY.join.intro}</p>
        </div>

        <div className="chooser">
          <div className="f-tabs" role="group" aria-label={COPY.join.question} data-reveal>
            {FORTES.map((f) => (
              <button key={f.id} type="button" className="f-tab" aria-pressed={active === f.id} aria-controls={`forte-${f.id}`} onClick={() => setActive(f.id)}>
                <span className="display">{f.verb}</span>
              </button>
            ))}
          </div>
          <div className="f-panels" aria-live="polite">
            {FORTES.map((f) => (
              <article key={f.id} id={`forte-${f.id}`} className="f-panel" hidden={ready && active !== f.id}>
                <div className="f-img">
                  <Picture image={f.image} sizes="(min-width: 1024px) 30vw, 92vw" />
                </div>
                <div className="f-copy">
                  <h3 className="f-who display f-anim">{f.who}</h3>
                  <p className="f-text f-anim">{f.text}</p>
                  {f.note && <p className="f-note f-anim">{f.note}</p>}
                  <div className="f-anim"><CtaLink id={`join-${f.id}`} cta={f.cta} /></div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="night">
          <div className="night-head">
            <h3 className="display h3" data-reveal>{COPY.join.nightHeading}</h3>
            <p className="runhead night-note" data-reveal>{COPY.join.nightNote}</p>
          </div>
          <ol className="night-list">
            {SHOW_NIGHT.map((n) => (
              <li key={n.time} data-reveal>
                <p className="n-time display num">{n.time}</p>
                <p className="n-label runhead">{n.label}</p>
                <p className="n-text">{n.text}</p>
              </li>
            ))}
          </ol>
          <a className="tlink" href={CONTACT.maps} target="_blank" rel="noopener noreferrer" data-reveal>
            {COPY.join.directions}
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>

        <div className="faq">
          <h3 className="display h3" data-reveal>{COPY.join.faqHeading}</h3>
          <div className="faq-list">
            {FAQ.map((f) => (
              <details key={f.q} data-reveal>
                <summary>
                  <span className="display">{f.q}</span>
                  <Plus size={20} strokeWidth={1.25} aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

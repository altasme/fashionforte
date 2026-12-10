import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { COPY, PHILOSOPHY, getPeople } from '../content/getContent'
import { Picture } from '../components/Picture'
import { Split } from '../components/Split'
import { revealWithin } from '../motion/reveals'
import { ensureGsap, prefersReducedMotion } from '../motion/gsap'

export function PeopleSection() {
  const people = getPeople()
  const [lead, ...rest] = people
  const scope = useRef<HTMLElement>(null)
  useGSAP(() => {
    revealWithin(scope.current!)
    if (prefersReducedMotion()) return
    // The founder portrait opens like the cover: two halves of a curtain part.
    const { gsap } = ensureGsap()
    const halves = scope.current!.querySelectorAll('.split-half')
    gsap.to(halves, {
      xPercent: (i) => (i === 0 ? -101 : 101), duration: 1.3, ease: 'power4.inOut',
      scrollTrigger: { trigger: scope.current!.querySelector('.person-lead .p-frame'), start: 'top 75%', once: true },
    })
  }, { scope })

  if (!lead) return null
  return (
    <section ref={scope} id="people" className="section stage spot" data-theme="stage" aria-labelledby="people-title">
      <div className="wrap">
        <Split id="people-title" className="display h2 people-h" text={COPY.people.heading} />

        <article className="person-lead">
          <figure>
            <div className="p-frame zoom" data-cursor="Portrait">
              <Picture image={lead.image} sizes="(min-width: 1024px) 40vw, 92vw" />
              <span className="split-half l" aria-hidden="true" />
              <span className="split-half r" aria-hidden="true" />
            </div>
            <figcaption className="runhead fcap-stage">{lead.imageCaption}</figcaption>
          </figure>
          <div className="p-copy">
            <h3 className="p-name display" data-reveal>{lead.name}</h3>
            <p className="p-roles runhead" data-reveal>{lead.roles}</p>
            {lead.text.map((t) => <p key={t.slice(0, 24)} className="p-text" data-reveal>{t}</p>)}
            <blockquote className="philo" data-reveal>
              <p className="display">“{PHILOSOPHY.quote}”</p>
              <footer className="runhead">{PHILOSOPHY.by}</footer>
            </blockquote>
          </div>
        </article>

        <div className="people-rest">
          {rest.map((p) => (
            <article key={p.id} className="person">
              <div className="p-frame zoom" data-reveal-img data-cursor="Portrait">
                <Picture image={p.image} sizes="(min-width: 1024px) 22vw, 44vw" />
              </div>
              <div>
                <h3 className="p-name-sm display" data-reveal>{p.name}</h3>
                <p className="p-roles runhead" data-reveal>{p.roles}</p>
                {p.text.map((t) => <p key={t.slice(0, 24)} className="p-text" data-reveal>{t}</p>)}
              </div>
            </article>
          ))}
        </div>
        <p className="people-more display" data-reveal>{COPY.people.more}</p>
      </div>
    </section>
  )
}

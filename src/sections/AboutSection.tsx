import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { COPY } from '../content/getContent'
import { Split } from '../components/Split'
import { revealWithin } from '../motion/reveals'

export function AboutSection() {
  const scope = useRef<HTMLElement>(null)
  const a = COPY.about
  useGSAP(() => revealWithin(scope.current!), { scope })

  return (
    <section ref={scope} id="about" className="section paper" data-theme="paper" aria-labelledby="about-title">
      <div className="wrap about">
        <div className="about-main">
          <Split id="about-title" className="display h2" text={a.heading} />
          <p className="lead" data-reveal>{a.lead}</p>
          {a.body.map((p) => <p key={p.slice(0, 24)} className="body measure" data-reveal>{p}</p>)}
        </div>
        <aside className="about-side">
          <div className="forte" data-reveal>
            <p className="forte-word display">{a.forte.word}</p>
            <p className="forte-ph">{a.forte.phonetic}</p>
            <p className="forte-mean">{a.forte.meaning}</p>
            <p className="forte-q display">{a.forte.question}</p>
            <p className="forte-note">{a.forte.note}</p>
          </div>
          <dl className="facts">
            {a.facts.map((f) => (
              <div key={f.k} data-reveal>
                <dt className="runhead">{f.k}</dt>
                <dd className="display">{f.v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  )
}

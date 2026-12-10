import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { COPY, JOIN_ROWS } from '../content/getContent'
import { CtaLink } from '../components/CtaLink'
import { Picture } from '../components/Picture'
import { revealWithin } from '../motion/reveals'

export function JoinSection() {
  const scope = useRef<HTMLElement>(null)
  const [active, setActive] = useState(JOIN_ROWS[0].id)
  useGSAP(() => revealWithin(scope.current!), { scope })

  return (
    <section ref={scope} id="join" className="section stage" data-theme="stage" aria-labelledby="join-title">
      <div className="wrap">
        <div className="join-head">
          <h2 id="join-title" className="display h2" data-reveal>{COPY.join.heading}</h2>
          <p data-reveal>{COPY.join.intro}</p>
        </div>
        <div className="join-body">
          <ul className="rows">
            {JOIN_ROWS.map((r) => (
              <li
                key={r.id}
                className="row"
                data-active={active === r.id}
                onMouseEnter={() => setActive(r.id)}
                onFocus={() => setActive(r.id)}
                data-reveal
              >
                <h3>{r.who}</h3>
                <p>{r.text}</p>
                <div className="act"><CtaLink id={`join-${r.id}`} cta={r.cta} /></div>
              </li>
            ))}
          </ul>
          <div className="join-preview" aria-hidden="true">
            {JOIN_ROWS.map((r) => (
              <Picture key={r.id} image={r.image} sizes="34vw" data-on={active === r.id} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

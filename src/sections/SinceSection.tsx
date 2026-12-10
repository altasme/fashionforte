import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { COPY, ORG, getMilestones } from '../content/getContent'
import { IMG } from '../content/images'
import { Picture } from '../components/Picture'
import { revealWithin, runwayEdge } from '../motion/reveals'

export function SinceSection() {
  const miles = getMilestones()
  const scope = useRef<HTMLElement>(null)
  const edge = useRef<HTMLSpanElement>(null)
  useGSAP(() => {
    revealWithin(scope.current!)
    runwayEdge(scope.current!, edge.current!)
  }, { scope })

  return (
    <section ref={scope} id="since-1977" className="section stage" data-theme="stage" aria-labelledby="since-title">
      <div className="edge" aria-hidden="true"><span ref={edge} /></div>
      <div className="wrap">
        <h2 id="since-title" className="display h2" data-reveal>{COPY.heritage.heading}</h2>
        <p className="purpose" data-reveal>{COPY.heritage.purpose}</p>

        <div className="founder">
          <div className="founder-frame" data-reveal-img>
            <Picture image={IMG.founder} sizes="(min-width: 1024px) 42vw, 92vw" />
          </div>
          <div>
            <h3 className="founder-name" data-reveal>{ORG.founder}</h3>
            <p className="founder-roles runhead" data-reveal>{COPY.heritage.roles}</p>
            {COPY.heritage.bio.map((p) => <p key={p.slice(0, 20)} data-reveal>{p}</p>)}
          </div>
        </div>

        <ol className="miles">
          {miles.map((m) => (
            <li key={m.id} className={`mile${m.emphasis ? ' emph' : ''}`}>
              <div className="yr" data-reveal>{m.yearLabel}</div>
              <div>
                <h3 data-reveal>{m.title}</h3>
                <p data-reveal>{m.text}</p>
                {m.images.length > 0 && (
                  <div className="mile-imgs">
                    {m.images.map((i) => (
                      <figure key={i.image.id}>
                        <div className="frame" data-reveal-img>
                          <Picture image={i.image} sizes="260px" />
                        </div>
                        <figcaption>{i.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

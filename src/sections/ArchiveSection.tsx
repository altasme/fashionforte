import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { COPY, getFloor, getSeries } from '../content/getContent'
import { CtaLink } from '../components/CtaLink'
import { Picture } from '../components/Picture'
import { revealWithin } from '../motion/reveals'

export function ArchiveSection() {
  const series = getSeries()
  const floor = getFloor()
  const scope = useRef<HTMLElement>(null)
  useGSAP(() => revealWithin(scope.current!), { scope })

  return (
    <section ref={scope} id="archive" className="section paper" data-theme="paper" aria-labelledby="archive-title">
      <div className="wrap">
        <h2 id="archive-title" className="display h2" data-reveal>{COPY.archive.heading}</h2>
        <ol className="series">
          {series.map((s) => (
            <li key={s.id} className="srow" data-reveal>
              <span className="rn" aria-label={s.numeral === 'Intl.' ? 'International' : `Series ${s.numeral}`}>{s.numeral}</span>
              <span className="meta runhead num">
                {[s.date, s.venue].filter(Boolean).join(' · ')}
              </span>
              <span className="note">{s.note}</span>
            </li>
          ))}
        </ol>
        <div className="mt-8" data-reveal>
          <CtaLink id="archive-more" variant="link" cta={{ mode: 'follow', label: COPY.archive.more }} />
        </div>

        <div className="floor">
          <div className="floor-head">
            <h3 className="display h2-sm" data-reveal>{COPY.archive.floorHeading}</h3>
          </div>
          <div className="strip" tabIndex={0} role="region" aria-label="Show night photographs, scroll sideways">
            {floor.map((f) => (
              <figure key={f.image.id}>
                <div className="frame">
                  <Picture image={f.image} sizes="(min-width: 768px) 420px, 78vw" />
                </div>
                <figcaption className="runhead">
                  <span>{f.caption}</span>
                  {f.image.credit && f.image.credit !== 'Fashion Forte archive' && <span>© {f.image.credit}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

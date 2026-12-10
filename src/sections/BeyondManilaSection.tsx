import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight } from 'lucide-react'
import { BEYOND, COPY, PRINT } from '../content/getContent'
import { Picture } from '../components/Picture'
import { revealWithin } from '../motion/reveals'

function OutLink({ href, label }: { href: string; label: string }) {
  return (
    <a className="tlink" href={href} target="_blank" rel="noopener noreferrer">
      {label}
      <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
    </a>
  )
}

export function BeyondManilaSection() {
  const scope = useRef<HTMLElement>(null)
  useGSAP(() => revealWithin(scope.current!), { scope })

  return (
    <section ref={scope} id="beyond-manila" className="section paper" data-theme="paper" aria-labelledby="beyond-title">
      <div className="wrap">
        <h2 id="beyond-title" className="display h2" data-reveal>{COPY.beyond.heading}</h2>
        <div className="beyond">
          <article className="b-print b-item" data-reveal>
            <h3 className="b-word">{PRINT.word}</h3>
            <div className="frame" data-reveal-img>
              <Picture image={PRINT.image} sizes="(min-width: 1024px) 36vw, 92vw" />
            </div>
            <p className="fcap runhead">{PRINT.imageCaption}</p>
            <p className="b-text">{PRINT.text}</p>
            <OutLink {...PRINT.link} />
          </article>
          <div className="b-side">
            {BEYOND.map((b) => (
              <article key={b.id} className="b-item" data-reveal>
                <h3 className="b-word">{b.word}</h3>
                {b.date && <p className="b-date num">{b.date}</p>}
                <p className="b-venue runhead">{b.venue}</p>
                <p className="b-text">{b.text}</p>
                {b.link && <div><OutLink {...b.link} /></div>}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

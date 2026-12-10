import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ANNIVERSARY, COPY, CTA, HONOUR } from '../content/getContent'
import { CtaLink } from '../components/CtaLink'
import { Split } from '../components/Split'
import { useCountdown } from '../hooks/useCountdown'
import { ensureGsap, prefersReducedMotion } from '../motion/gsap'
import { revealWithin } from '../motion/reveals'

const pad = (n: number, l = 2) => String(n).padStart(l, '0')

/** Each digit sits in its own mask; a new value slides in from above. */
function Digits({ v }: { v: string }) {
  return (
    <span className="cd-v">
      {v.split('').map((d, i) => (
        <span className="cd-d" key={i}><span key={d}>{d}</span></span>
      ))}
    </span>
  )
}

export function FiftySection() {
  const scope = useRef<HTMLElement>(null)
  const t = useCountdown(ANNIVERSARY.targetISO)
  const f = COPY.fifty

  useGSAP(() => {
    revealWithin(scope.current!)
    if (prefersReducedMotion()) return
    const { gsap } = ensureGsap()
    const text = scope.current!.querySelector('.fifty-mark text') as SVGTextElement | null
    if (!text) return
    const len = 2600
    gsap.set(text, { strokeDasharray: len, strokeDashoffset: len })
    gsap.timeline({ scrollTrigger: { trigger: text, start: 'top 80%', once: true } })
      .to(text, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' })
      .to(text, { fill: '#c9a85b', duration: 0.8, ease: 'power1.out' }, '-=0.35')
    gsap.fromTo(scope.current!.querySelectorAll('.tag-line'), { opacity: 0.18 }, {
      opacity: 1, stagger: 0.5, ease: 'none',
      scrollTrigger: { trigger: scope.current!.querySelector('.tagline'), start: 'top 80%', end: 'bottom 45%', scrub: true },
    })
  }, { scope })

  const units = [
    { k: 'Days', v: t ? pad(t.days, 3) : '000' },
    { k: 'Hours', v: t ? pad(t.hours) : '00' },
    { k: 'Minutes', v: t ? pad(t.minutes) : '00' },
    { k: 'Seconds', v: t ? pad(t.seconds) : '00' },
  ]

  return (
    <section ref={scope} id="fifty" className="section stage spot fifty" data-theme="stage" aria-labelledby="fifty-title">
      <div className="wrap">
        <svg className="fifty-mark" viewBox="0 0 760 380" role="img" aria-label={`${f.numeral}th anniversary`}>
          <text x="380" y="352" textAnchor="middle" fontSize="470" letterSpacing="-14">
            {f.numeral}
            <tspan fontSize="150" dy="-262" dx="10">th</tspan>
          </text>
        </svg>
        <div className="fifty-years runhead num" aria-hidden="true">
          <span>1977</span>
          <span>{f.series}</span>
          <span>2027</span>
        </div>
        <Split id="fifty-title" className="display h2 mt-14" text={f.heading} />
        <p className="runhead mt-5 text-[color:var(--mute-stage)]" data-reveal>{f.date}</p>
        <p className="sub" data-reveal>{f.sub}</p>

        <div className="cd" aria-hidden="true">
          {units.map((u) => (
            <div key={u.k}>
              <Digits v={u.v} />
              <div className="cd-k runhead">{u.k}</div>
            </div>
          ))}
        </div>
        <p className="sr-only">
          {t ? `Fashion Forte turns fifty on ${ANNIVERSARY.label}, in ${t.days} days.` : `Fashion Forte turns fifty on ${ANNIVERSARY.label}.`}
        </p>
        <div className="fifty-actions" data-reveal>
          <CtaLink id="fifty-ask" cta={CTA.fifty} />
          <CtaLink id="fifty-follow" variant="link" cta={CTA.fiftyFollow} />
        </div>

        <p className="tagline display" aria-label={f.tagline.join(' ')}>
          {f.tagline.map((l) => <span key={l} className="tag-line" aria-hidden="true">{l}</span>)}
        </p>
        <p className="philosophy" data-reveal>{f.philosophy}</p>

        <div className="honour">
          <h3 className="runhead honour-h" data-reveal>{f.honourHeading}</h3>
          <ul>
            {HONOUR.map((h) => (
              <li key={h.who} data-reveal>
                <span className="display">{h.who}</span>
                <span>{h.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="share" data-reveal>
          <p className="share-tag display">{f.hashtag}</p>
          <p>{f.share.note}</p>
          <CtaLink id="fifty-share" variant="ghost" cta={CTA.share} />
        </div>
      </div>
    </section>
  )
}

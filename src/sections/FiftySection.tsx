import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ANNIVERSARY, COPY, CTA } from '../content/getContent'
import { CtaLink } from '../components/CtaLink'
import { useCountdown } from '../hooks/useCountdown'
import { ensureGsap, prefersReducedMotion } from '../motion/gsap'
import { revealWithin } from '../motion/reveals'

const pad = (n: number, l = 2) => String(n).padStart(l, '0')

export function FiftySection() {
  const scope = useRef<HTMLElement>(null)
  const t = useCountdown(ANNIVERSARY.targetISO)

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
  }, { scope })

  const units = t
    ? [
        { k: 'Days', v: pad(t.days, 3) },
        { k: 'Hours', v: pad(t.hours) },
        { k: 'Minutes', v: pad(t.minutes) },
        { k: 'Seconds', v: pad(t.seconds) },
      ]
    : null

  return (
    <section ref={scope} id="fifty" className="section stage fifty" data-theme="stage" aria-labelledby="fifty-title">
      <div className="wrap">
        <svg className="fifty-mark" viewBox="0 0 760 380" role="img" aria-label={`${COPY.fifty.numeral}th anniversary`}>
          <text x="380" y="352" textAnchor="middle" fontSize="470" letterSpacing="-14">
            {COPY.fifty.numeral}
            <tspan fontSize="150" dy="-262" dx="10">th</tspan>
          </text>
        </svg>
        <div className="fifty-years runhead num" aria-hidden="true">
          <span>1977</span>
          <span>{COPY.fifty.series}</span>
          <span>2027</span>
        </div>
        <h2 id="fifty-title" className="display h2 mt-14" data-reveal>{COPY.fifty.heading}</h2>
        <p className="runhead mt-5 text-[color:var(--mute-stage)]" data-reveal>{COPY.fifty.date}</p>
        <p className="sub" data-reveal>{COPY.fifty.sub}</p>

        <div className="cd" aria-hidden="true">
          {(units ?? [{ k: 'Days', v: '000' }, { k: 'Hours', v: '00' }, { k: 'Minutes', v: '00' }, { k: 'Seconds', v: '00' }]).map((u) => (
            <div key={u.k}>
              <div className="cd-v">{u.v}</div>
              <div className="cd-k runhead">{u.k}</div>
            </div>
          ))}
        </div>
        <p className="sr-only" aria-live="off">
          {t ? `Fashion Forte turns fifty on ${ANNIVERSARY.label}, in ${t.days} days.` : `Fashion Forte turns fifty on ${ANNIVERSARY.label}.`}
        </p>

        <div className="fifty-actions" data-reveal>
          <CtaLink id="fifty-ask" cta={CTA.fifty} />
          <CtaLink id="fifty-follow" variant="link" cta={CTA.fiftyFollow} />
        </div>
      </div>
    </section>
  )
}

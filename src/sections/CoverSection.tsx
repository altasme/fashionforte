import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { COPY } from '../content/getContent'
import { ArrowRight } from 'lucide-react'
import { Logo } from '../components/Logo'
import { ensureGsap, prefersReducedMotion } from '../motion/gsap'
import { DUR, EASE, STAGGER } from '../motion/tokens'

export function CoverSection() {
  const scope = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)

  useGSAP(
    () => {
      const { gsap } = ensureGsap()
      const root = scope.current!
      const lines = root.querySelectorAll('h1 .line > span')
      const fade = root.querySelectorAll('[data-reveal]')
      const curtainL = root.querySelector('.c-l')
      const curtainR = root.querySelector('.c-r')
      if (prefersReducedMotion()) return
      let played = false
      try { played = sessionStorage.getItem('ff-intro') === '1' } catch {}
      const tl = gsap.timeline({ defaults: { ease: EASE.editorial } })
      if (!played) {
        tl.to([curtainL, curtainR], { xPercent: (i) => (i === 0 ? -101 : 101), duration: DUR.intro, ease: EASE.curtain, delay: 0.35 })
        try { sessionStorage.setItem('ff-intro', '1') } catch {}
      } else {
        gsap.set([curtainL, curtainR], { display: 'none' })
      }
      tl.fromTo(lines, { yPercent: 105, y: 0 }, { yPercent: 0, y: 0, duration: DUR.text, stagger: STAGGER.lines }, played ? 0 : '-=0.45')
        .to(fade, { opacity: 1, duration: 0.8, stagger: 0.08 }, '-=0.6')
      gsap.to(root.querySelector('.cover-media'), {
        scale: 1.06, transformOrigin: '50% 30%', ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope },
  )

  return (
    <section ref={scope} id="top" className="cover stage" data-theme="stage" aria-labelledby="cover-title">
      <div className="cover-media">
        <video
          ref={video}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/runway-poster.webp"
          aria-label={COPY.cover.videoLabel}
        >
          <source src="/images/runway-1080.mp4" type="video/mp4" media="(min-width: 1024px)" />
          <source src="/images/runway.mp4" type="video/mp4" />
        </video>
        <span className="cover-grain" aria-hidden="true" />
        <span className="cover-credit runhead">{COPY.cover.videoCredit}</span>
      </div>
      <Logo variant="mark" className="cover-mark" />
      <div className="cover-copy">
        <h1 id="cover-title" className="display">
          {COPY.cover.headline.map((l) => (
            <span className="line" key={l}><span>{l}</span></span>
          ))}
        </h1>
        <p className="cover-sub" data-reveal>{COPY.cover.sub}</p>
        <div className="cover-actions" data-reveal>
          <a className="btn" href={COPY.cover.ctaPrimary.href}>{COPY.cover.ctaPrimary.label}</a>
          <a className="tlink" href={COPY.cover.ctaSecondary.href}>
            {COPY.cover.ctaSecondary.label}
            <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="curtain" aria-hidden="true">
        <div className="c-l"><Logo variant="mark-left" /></div>
        <div className="c-r"><Logo variant="mark-right" /></div>
      </div>
    </section>
  )
}

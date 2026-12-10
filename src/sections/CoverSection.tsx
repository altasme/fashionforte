import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { COPY } from '../content/getContent'
import { ArrowRight } from 'lucide-react'
import { Logo } from '../components/Logo'
import { ensureGsap, prefersReducedMotion } from '../motion/gsap'
import { DUR, EASE, STAGGER } from '../motion/tokens'

export function CoverSection() {
  const scope = useRef<HTMLElement>(null)
  const skipBtn = useRef<HTMLButtonElement>(null)

  useGSAP(
    () => {
      const { gsap } = ensureGsap()
      const root = scope.current!
      const q = (s: string) => root.querySelectorAll<HTMLElement>(s)
      if (prefersReducedMotion()) return
      let played = false
      try { played = sessionStorage.getItem('ff-intro') === '1' } catch {}
      const tl = gsap.timeline({ defaults: { ease: EASE.editorial } })

      if (!played) {
        // The intro: the two halves of the mirrored F part like stage curtains,
        // a gold rule draws from 1977 to 2027, then the programme sets itself.
        tl.fromTo(q('.curtain .logo-mask'), { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' }, 0.1)
          .fromTo(q('.intro-years span'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.1 }, 0.3)
          .fromTo(q('.intro-rule'), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: EASE.curtain }, 0.4)
          .to(q('.intro-years, .curtain .logo-mask'), { opacity: 0, duration: 0.3, ease: 'power1.in' }, 1.1)
          .to([q('.c-l')[0], q('.c-r')[0]], { xPercent: (i) => (i === 0 ? -101 : 101), duration: 1.0, ease: EASE.curtain }, 1.2)
        try { sessionStorage.setItem('ff-intro', '1') } catch {}
      } else {
        gsap.set(q('.curtain'), { display: 'none' })
      }
      tl.fromTo(q('h1 .line > span'), { yPercent: 105, y: 0 }, { yPercent: 0, y: 0, duration: DUR.text, stagger: STAGGER.lines }, played ? 0 : '-=0.5')
        .to(q('[data-reveal]'), { opacity: 1, duration: 0.8, stagger: 0.08 }, '-=0.6')
        .fromTo(q('.cover-facts > div'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.07 }, '-=0.6')
        .fromTo(q('.cover-facts'), { '--rule': 0 }, { '--rule': 1, duration: 1, ease: EASE.curtain }, '<')
        .set(q('.curtain'), { display: 'none' })

      // Skippable: any scroll, key or the button finishes the intro at once.
      const skip = () => { if (tl.isActive()) tl.progress(1) }
      const btn = skipBtn.current
      if (!played && btn) {
        gsap.fromTo(btn, { opacity: 0 }, { opacity: 1, duration: 0.4, delay: 0.4 })
        tl.call(() => gsap.to(btn, { opacity: 0, duration: 0.3, onComplete: () => { btn.hidden = true } }))
      } else if (btn) btn.hidden = true
      btn?.addEventListener('click', skip)
      window.addEventListener('wheel', skip, { passive: true, once: true })
      window.addEventListener('touchmove', skip, { passive: true, once: true })
      window.addEventListener('keydown', skip, { once: true })

      gsap.to(root.querySelector('.cover-media'), {
        scale: 1.06, transformOrigin: '50% 30%', ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      })
      return () => {
        btn?.removeEventListener('click', skip)
        window.removeEventListener('wheel', skip)
        window.removeEventListener('touchmove', skip)
        window.removeEventListener('keydown', skip)
      }
    },
    { scope },
  )

  return (
    <section ref={scope} id="top" className="cover stage" data-theme="stage" aria-labelledby="cover-title">
      <div className="cover-media" data-cursor="Runway">
        <video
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
        <dl className="cover-facts">
          {COPY.cover.facts.map((f) => (
            <div key={f.k}>
              <dt className="runhead">{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="curtain" aria-hidden="true">
        <div className="c-l"><Logo variant="mark-left" /></div>
        <div className="c-r"><Logo variant="mark-right" /></div>
        <div className="intro-years runhead num">
          <span>{COPY.cover.years[0]}</span>
          <i className="intro-rule" />
          <span>{COPY.cover.years[1]}</span>
        </div>
      </div>
      <button ref={skipBtn} type="button" className="skip runhead">{COPY.cover.skip}</button>
    </section>
  )
}

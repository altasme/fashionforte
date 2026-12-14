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
        // The intro, staged like a show opening: a gold seam draws down the join of two
        // pleated drapes, the mirrored F settles across it, 1977 and 2027 are ruled
        // together, then the drapes part (each carrying half of the F) and light spills
        // through the gap onto the runway video.
        const L = q('.c-l')[0], R = q('.c-r')[0]
        // Each F is drawn as a fine gold outline first, then filled, like ink on a programme.
        const paths = Array.from(root.querySelectorAll<SVGPathElement>('.curtain .logo-svg path'))
        paths.forEach((p) => {
          const len = p.getTotalLength()
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 })
        })
        tl.fromTo(q('.c-edge'), { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: 'power3.inOut' }, 0)
          .to(paths, { strokeDashoffset: 0, duration: 1.05, ease: 'power2.inOut' }, 0.1)
          .to(paths, { fillOpacity: 1, strokeOpacity: 0, duration: 0.5, ease: 'power1.out' }, 0.9)
          .fromTo(q('.intro-years span'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 }, 0.75)
          .fromTo(q('.intro-rule'), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: EASE.curtain }, 0.8)
          .to(q('.intro-years'), { opacity: 0, duration: 0.25, ease: 'power1.in' }, 1.45)
          .to(q('.c-glow'), { opacity: 1, duration: 0.3, ease: 'power1.out' }, 1.47)
          .to([L, R], { xPercent: (i) => (i === 0 ? -101 : 101), duration: 1.15, ease: EASE.curtain }, 1.55)
          .to(q('.c-l .c-logo'), { x: -40, duration: 1.15, ease: EASE.curtain }, 1.55)
          .to(q('.c-r .c-logo'), { x: 40, duration: 1.15, ease: EASE.curtain }, 1.55)
          .to(q('.c-folds'), { backgroundPositionX: (i) => (i === 0 ? '-60px' : '60px'), duration: 1.15, ease: EASE.curtain }, 1.55)
          .to(q('.c-glow'), { opacity: 0, scaleX: 3, duration: 1.1, ease: 'power2.out' }, 1.7)
          .fromTo(q('.cover-media video'), { scale: 1.12 }, { scale: 1, duration: 1.9, ease: EASE.editorial }, 1.55)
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
      <div className="cover-media" >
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
        <span className="c-glow" />
        <div className="c-l"><span className="c-folds" /><i className="c-edge" /><span className="c-logo"><Logo variant="mark-left" /></span></div>
        <div className="c-r"><span className="c-folds" /><i className="c-edge" /><span className="c-logo"><Logo variant="mark-right" /></span></div>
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

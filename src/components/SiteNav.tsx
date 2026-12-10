import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { CONTACT, NAV } from '../content/site'
import { Logo } from './Logo'
import { scrollToHash, setScrollLocked } from '../motion/lenis'
import { track } from '../lib/analytics'

type Surface = 'stage' | 'stage-solid' | 'paper'

export function SiteNav() {
  const [surface, setSurface] = useState<Surface>('stage')
  const [active, setActive] = useState<string>('')
  const [open, setOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-theme]'))
    let raf = 0
    const update = () => {
      raf = 0
      const y = (navRef.current?.getBoundingClientRect().bottom ?? 64) + 1
      const current = sections.find((s) => {
        const r = s.getBoundingClientRect()
        return r.top <= y && r.bottom > y
      })
      if (!current) return
      const theme = current.dataset.theme
      if (theme === 'paper') setSurface('paper')
      else if (current.id === 'top' && window.scrollY < 40) setSurface('stage')
      else setSurface('stage-solid')
      setActive(current.id ? `#${current.id}` : '')
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const main = document.querySelector('main')
    main?.setAttribute('inert', '')
    setScrollLocked(true)
    const focusables = () => Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a, button') ?? [])
    focusables()[0]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab') {
        const f = focusables()
        if (!f.length) return
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus() }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      main?.removeAttribute('inert')
      setScrollLocked(false)
      menuBtn.current?.focus()
    }
  }, [open])

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return
    e.preventDefault()
    setOpen(false)
    track('nav_click', { href })
    requestAnimationFrame(() => scrollToHash(href))
    history.replaceState(null, '', href)
  }

  return (
    <>
      <nav ref={navRef} className="nav" data-surface={surface} aria-label="Main">
        <a href="#top" className="nav-brand" onClick={(e) => go(e, '#top')} aria-label="Fashion Forte, back to the cover">
          <Logo variant="mark" className="h-[30px]" />
          <Logo variant="wordmark" className="hidden h-[13px] sm:block" />
        </a>
        <div className="nav-links runhead">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} aria-current={active === n.href ? 'true' : undefined} onClick={(e) => go(e, n.href)}>
              {n.label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <a className="pill" href={CONTACT.messenger} target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click', { id: 'nav-message', channel: 'messenger' })}>
            Message us
          </a>
          <button ref={menuBtn} type="button" className="menu-btn" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(true)}>
            Menu
          </button>
        </div>
      </nav>
      {open && (
        <div id="site-menu" ref={menuRef} className="menu" role="dialog" aria-modal="true" aria-label="Site menu">
          <button type="button" className="menu-close runhead inline-flex items-center gap-2" onClick={() => setOpen(false)}>
            Close <X size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
          {NAV.map((n) => (
            <a key={n.href} className="menu-link" href={n.href} onClick={(e) => go(e, n.href)}>
              {n.label}
            </a>
          ))}
          <a className="btn mt-auto" href={CONTACT.messenger} target="_blank" rel="noopener noreferrer">Message Fashion Forte</a>
        </div>
      )}
    </>
  )
}

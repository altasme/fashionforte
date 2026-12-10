import { COPY, CONTACT, NAV } from '../content/getContent'
import { Logo } from '../components/Logo'
import { track } from '../lib/analytics'

export function FooterSection() {
  const year = new Date().getFullYear()
  const rows = [
    { k: 'Messenger', v: 'Message Fashion Forte', href: CONTACT.messenger, ext: true, ch: 'messenger' },
    { k: 'Phone', v: CONTACT.phone.display, href: `tel:${CONTACT.phone.tel}`, ext: false, ch: 'phone' },
    { k: `Email · ${CONTACT.emailOwner}`, v: CONTACT.email, href: `mailto:${CONTACT.email}`, ext: false, ch: 'email' },
    { k: 'Facebook', v: CONTACT.facebookName, href: CONTACT.facebook, ext: true, ch: 'facebook' },
  ].filter((r) => r.href)

  return (
    <footer id="contact" className="footer" data-theme="stage">
      <div className="wrap">
        <p className="closing">{COPY.footer.closing}</p>
        <div className="contacts">
          {rows.map((r) => (
            <a
              key={r.k}
              className="contact"
              href={r.href}
              {...(r.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              onClick={() => track('cta_click', { id: `footer-${r.ch}`, channel: r.ch })}
            >
              <span className="k runhead">{r.k}</span>
              <span className={`v${r.ch === 'email' || r.ch === 'phone' ? ' plain' : ''}`}>
                {r.ch === 'email' ? <>{r.v.split('@')[0]}<wbr />@{r.v.split('@')[1]}</> : r.v}
              </span>
            </a>
          ))}
        </div>
        <nav className="flinks runhead" aria-label="Footer">
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          <a href="/privacy">Privacy</a>
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="fine">
            <span>Crowne Plaza Manila Galleria, Ortigas Center, Quezon City</span>
            {COPY.footer.credits.map((c) => <span key={c}>{c}</span>)}
            <span>© {year} Fashion Forte.</span>
          </div>
          <Logo variant="logo" className="h-[88px] text-white" label="Fashion Forte" />
        </div>
      </div>
    </footer>
  )
}

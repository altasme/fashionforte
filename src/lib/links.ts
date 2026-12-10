import { CONTACT } from '../content/site'
import type { CtaMode } from '../content/config'

export type ResolvedLink = { href: string; external: boolean; channel: string }

export function resolveCta(cta: { mode: CtaMode; subject?: string }): ResolvedLink | null {
  switch (cta.mode) {
    case 'messenger':
      return CONTACT.messenger ? { href: CONTACT.messenger, external: true, channel: 'messenger' } : null
    case 'mailto':
      return CONTACT.email
        ? { href: `mailto:${CONTACT.email}${cta.subject ? `?subject=${encodeURIComponent(cta.subject)}` : ''}`, external: false, channel: 'email' }
        : null
    case 'tel':
      return CONTACT.phone ? { href: `tel:${CONTACT.phone.tel}`, external: false, channel: 'phone' } : null
    case 'follow':
      return CONTACT.facebook ? { href: CONTACT.facebook, external: true, channel: 'facebook' } : null
  }
}

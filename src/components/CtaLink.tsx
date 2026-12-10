import { ArrowRight } from 'lucide-react'
import type { CtaMode } from '../content/config'
import { resolveCta } from '../lib/links'
import { track } from '../lib/analytics'

type Props = { cta: { mode: CtaMode; label: string; subject?: string }; variant?: 'btn' | 'ghost' | 'link'; id: string }

export function CtaLink({ cta, variant = 'btn', id }: Props) {
  const link = resolveCta(cta)
  if (!link) return null // a channel that is missing or failed PG3 does not render
  const cls = variant === 'link' ? 'tlink' : variant === 'ghost' ? 'btn btn-ghost' : 'btn'
  return (
    <a
      href={link.href}
      className={cls}
      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      onClick={() => track('cta_click', { id, channel: link.channel })}
    >
      {cta.label}
      {variant === 'link' && <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />}
    </a>
  )
}

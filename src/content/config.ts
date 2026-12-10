export type CtaMode = 'messenger' | 'mailto' | 'tel' | 'follow'

export const CTA = {
  designers: { mode: 'messenger' as CtaMode, label: 'Message us about showing a collection' },
  models: { mode: 'messenger' as CtaMode, label: 'Message us about casting' },
  creatives: { mode: 'messenger' as CtaMode, label: 'Message us about your work' },
  partners: { mode: 'mailto' as CtaMode, label: 'Email about sponsorship or media', subject: 'Fashion Forte partnership enquiry' },
  guests: { mode: 'follow' as CtaMode, label: 'Follow for show dates' },
  fifty: { mode: 'mailto' as CtaMode, label: 'Ask about the 50th', subject: 'Fashion Forte 50th anniversary' },
  fiftyFollow: { mode: 'follow' as CtaMode, label: 'Follow the 50th' },
  share: { mode: 'messenger' as CtaMode, label: 'Share a photo or memory' },
}

export const NEWSLETTER = { mode: 'follow' as 'follow' | 'api' }
export const ANNIVERSARY = { targetISO: '2027-09-19T00:00:00+08:00', label: '19 September 2027' } // G2
export const CONTENT_SOURCE = 'static'

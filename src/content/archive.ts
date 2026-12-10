import type { SeriesEntry } from '../types/content'
import { IMG } from './images'

// Only series with an independent source are listed (CLAUDE.md 7.3).
export const SERIES: SeriesEntry[] = [
  { id: 'xv', numeral: 'XV', date: '20 Oct 2022', venue: 'Crowne Plaza Manila Galleria', note: 'Resty Lagare’s first local collection', source: 'F-09', verification: 'P', published: true },
  { id: 'xvii', numeral: 'XVII', date: '29 Jun 2023', venue: 'Crowne Plaza Manila Galleria', note: 'Barge Ramos closes with Filipinesque', source: 'F-10', verification: 'P', published: true },
  { id: 'xviii', numeral: 'XVIII', date: 'Sept 2023', venue: 'Crowne Plaza Manila Galleria', note: 'Albert Andrada, Jezelle Amorado, Carl Arcusa and Toni Kimpo', source: 'F-11', verification: 'P', published: true },
  { id: 'intl', numeral: 'Intl.', date: '8 Feb 2025', venue: 'Maia Hotel Jakarta', note: 'Collections by Nardie Presa and Resty Lagare', tag: 'Jakarta', source: 'F-15', verification: 'P', published: true },
  { id: 'xxiii', numeral: 'XXIII', date: '20 Mar 2025', venue: 'Ruby Ballroom, Crowne Plaza', note: 'Standing room only; La Presa opens, Ken Pizarro closes', source: 'F-12', verification: 'P', published: true },
  { id: 'xxiv', numeral: 'XXIV', date: '2025', venue: 'Crowne Plaza Manila Galleria', note: 'A series of bridal designs', source: 'F-14', verification: 'P', published: true },
]

// Show-night photographs without a confirmed series; captioned by moment only.
export const FLOOR = [
  { image: IMG.hallFull, caption: 'Both sides of the runway, full' },
  { image: IMG.finale, caption: 'The final walk' },
  { image: IMG.hallBlue, caption: 'House lights down' },
  { image: IMG.stageLineup, caption: 'On stage' },
  { image: IMG.rehearsal, caption: 'Rehearsal' },
]

import type { SeriesEntry, GalleryCategory, GalleryItem } from '../types/content'
import { IMG } from './images'

// Series with a source (F-xx) or a client document (CL). Unlisted numbers are absent, not invented.
export const SERIES: SeriesEntry[] = [
  { id: 'xv', numeral: 'XV', date: '20 Oct 2022', venue: 'Crowne Plaza Manila Galleria', note: 'Resty Lagare’s first local collection', source: 'F-09', verification: 'P', published: true },
  { id: 'xvii', numeral: 'XVII', date: '29 Jun 2023', venue: 'Crowne Plaza Manila Galleria', note: 'Barge Ramos closes with Filipinesque', source: 'F-10', verification: 'P', published: true },
  { id: 'xviii', numeral: 'XVIII', date: 'Sept 2023', venue: 'Crowne Plaza Manila Galleria', note: 'Albert Andrada, Jezelle Amorado, Carl Arcusa and Toni Kimpo', source: 'F-11', verification: 'P', published: true },
  { id: 'intl', numeral: 'Intl.', date: '8 Feb 2025', venue: 'Maia Hotel Jakarta', note: 'Collections by Nardie Presa and Resty Lagare', source: 'F-15', verification: 'P', published: true },
  { id: 'xxiii', numeral: 'XXIII', date: '20 Mar 2025', venue: 'Ruby Ballroom, Crowne Plaza', note: 'Standing room only; La Presa opens, Ken Pizarro closes', source: 'F-12', verification: 'P', published: true },
  { id: 'xxiv', numeral: 'XXIV', date: '2025', venue: 'Crowne Plaza Manila Galleria', note: 'A season of bridal designs', source: 'F-14', verification: 'P', published: true },
  { id: 'xxviii', numeral: 'XXVIII', date: '27 Aug 2026', venue: 'Crowne Plaza Manila Galleria', note: 'Ulysses King’s Threads Across Sands, with Sergio Azuaga in the finale', source: 'CL', verification: 'A', published: true },
  { id: 'xxix', numeral: 'XXIX', date: '2026', venue: 'Crowne Plaza Manila Galleria', note: '1 Model. 1 Designer. 1 Look.', source: 'CL', verification: 'A', published: true },
]

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  { id: 'xxviii', label: 'Series XXVIII' },
  { id: 'collections', label: 'Collections' },
  { id: 'designers', label: 'Designers' },
  { id: 'portraits', label: 'Portraits' },
  { id: 'room', label: 'The room' },
  { id: 'history', label: 'Before 2015' },
]

// Each photograph appears once. Captions describe the moment; people are named only where the client named them.
export const GALLERY: GalleryItem[] = [
  { image: IMG.walkFar, caption: 'The closing walk begins', category: 'xxviii', label: 'Threads Across Sands' },
  { image: IMG.whiteDetail, caption: 'Sheer embroidery, ivory on ivory', category: 'xxviii', label: 'Threads Across Sands' },
  { image: IMG.bow, caption: 'The designer’s walk', category: 'xxviii', label: 'Series XXVIII' },
  { image: IMG.lineup, caption: 'Curtain call', category: 'xxviii', label: 'Series XXVIII' },
  { image: IMG.walkClose, caption: 'A beaded cross at the collar', category: 'xxviii', label: 'Threads Across Sands' },
  { image: IMG.whiteTrio, caption: 'Layered capes in white and silver', category: 'collections' },
  { image: IMG.denimWalk, caption: 'Indigo denim, cropped and wide', category: 'collections' },
  { image: IMG.menswear, caption: 'Menswear in washed denim', category: 'collections' },
  { image: IMG.stageLineup, caption: 'White trousers under stage light', category: 'collections' },
  { image: IMG.rehearsal, caption: 'Evening gowns at rehearsal', category: 'collections' },
  { image: IMG.curtainCall2, caption: 'Roses for the curtain call', category: 'designers' },
  { image: IMG.finaleLine, caption: 'The final bow, end to end', category: 'designers' },
  { image: IMG.designersBackdrop, caption: 'Designers before the monogram', category: 'designers' },
  { image: IMG.bouquetsGroup, caption: 'After the show', category: 'designers' },
  { image: IMG.finale, caption: 'The final walk', category: 'designers' },
  { image: IMG.portraitDrape, caption: 'Chartreuse under grey organza', category: 'portraits' },
  { image: IMG.portraitBarong, caption: 'An embroidered barong', category: 'portraits' },
  { image: IMG.portraitSheer, caption: 'Black, sheer at the hem', category: 'portraits' },
  { image: IMG.portraitTrio, caption: 'Three looks, one wall', category: 'portraits' },
  { image: IMG.portraitPina, caption: 'Sheer, with an asymmetric hem', category: 'portraits' },
  { image: IMG.portraitDuo, caption: 'Sash and appliqué', category: 'portraits' },
  { image: IMG.designerSash, caption: 'A yellow sash over black', category: 'portraits' },
  { image: IMG.houseDark, caption: 'House lights down', category: 'room' },
  { image: IMG.stageSet, caption: 'Before the doors open', category: 'room' },
  { image: IMG.hallWide, caption: 'Every seat taken', category: 'room' },
  { image: IMG.crowd, caption: 'Phones up', category: 'room' },
  { image: IMG.hallBlue, caption: 'Blue hour in the ballroom', category: 'room' },
  { image: IMG.castGroup, caption: 'The whole cast', category: 'room' },
  { image: IMG.hallRunway, caption: 'Under the monogram', category: 'room' },
  { image: IMG.programme1983, caption: 'Programme, 16 January 1983', category: 'history' },
  { image: IMG.earlyNavy, caption: 'A Night with the Navy', category: 'history' },
  { image: IMG.earlyPurple, caption: 'An early Nardie Presa collection', category: 'history' },
  { image: IMG.wovenGown, caption: 'A gown with a skirt of bamboo slats', category: 'history' },
]

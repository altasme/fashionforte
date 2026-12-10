import type { Era } from '../types/content'
import { IMG } from './images'

// CL = client-approved documents (docs/client). F-xx = Appendix D. Gaps are left as gaps.
export const ERAS: Era[] = [
  {
    id: 'e1977', year: '1977', title: 'The beginning',
    text: [
      'On 25 April 1977, at 24, Nardie Montoya Presa opened a fashion shop in Malate, Manila.',
      'On 19 September the first Fashion Forte gala filled the Luzon-Visayas Ballroom of the Philippine Plaza: designers, models, actors, broadcasters, business and government guests, gathered for an evening built around the clothes. Tickets were ₱150.',
    ],
    aside: { label: 'In the room, as the founder remembers it', text: 'Azenith Briones, Inez Manapul, Rez Cortez, Ronnie Mercado, Janet Bordon, Susan Valdez, Joe Quirino, the mayors of Cavite and Pangasinan, friends from PR Times Journal and Student Canteen.' },
    images: [{ image: IMG.earlyNavy, caption: 'An early Fashion Forte finale, A Night with the Navy' }],
    source: 'CL; F-01, F-03', verification: 'A',
  },
  {
    id: 'e1978', year: '1978 to 1987', title: 'Building an identity',
    text: [
      'Client by client and dressmaker by dressmaker, Presa grew the business and learned what a show needs: designers with vision, models who can carry a garment, a team behind the curtain and an audience that cares.',
      'Out of those years came the idea Fashion Forte still runs on: fashion is not only what you wear, it is an experience.',
    ],
    images: [
      { image: IMG.programme1983, caption: 'Programme, Philippine Plaza Grand Ballroom, 16 January 1983' },
      { image: IMG.earlyPurple, caption: 'An early Nardie Presa collection' },
    ],
    source: 'CL; client-supplied programme', verification: 'A',
  },
  {
    id: 'e1988', year: '1988', title: 'The Bamboo Gown',
    text: [
      'At the Singapore Fashion Connection, Presa presented a gown made of bamboo, a material Filipinos know for its strength and give. It is remembered as a grand prize winner, and as proof that a traditional material could carry a modern idea.',
    ],
    images: [{ image: IMG.wovenGown, caption: 'A Nardie Presa gown with a skirt of bamboo slats, on display' }],
    source: 'CL; F-20', verification: 'A',
  },
  {
    id: 'e1990', year: '1990 to 2012', title: 'Twenty-two years abroad',
    text: [
      'In 1990, at 37, Presa moved to the United States and lived there for twenty-two years. Fashion Forte went quiet. Some of the dressmakers from the old production circle moved on, several to Saudi Arabia.',
      'The idea did not stay behind. It travelled with its founder.',
    ],
    images: [],
    source: 'CL; F-04', verification: 'A',
  },
  {
    id: 'e2012', year: '2012', title: 'Homecoming',
    text: [
      'Presa came home on 25 January 2012, at 59, to an industry remade by new designers, new media and new venues, and to a generation of emerging designers who could only show in malls and clubs.',
    ],
    images: [],
    source: 'CL; F-05', verification: 'A',
  },
  {
    id: 'e2015', year: '2015', title: 'The revival',
    text: [
      'Reconnecting with Audie and Joey Espino, Presa brought Fashion Forte back: a hotel runway again for designers, models, photographers, organisers and sponsors, with its 1977 identity intact.',
    ],
    images: [{ image: IMG.founderDirector, caption: 'Nardie Montoya Presa with director Audie Espino' }],
    source: 'CL', verification: 'A',
  },
  {
    id: 'e2016', year: '2016 to 2024', title: 'A collaborative runway, then a digital one',
    text: [
      'Show by show, Fashion Forte became a collaboration of designers, directors, models, photographers, stylists, makeup artists and sponsors. Then social media changed the stakes: every show now also made portfolios, campaigns and editorial photographs.',
      'The numbered series settled at Crowne Plaza Manila Galleria, several shows a year, directed by Audie Espino.',
    ],
    series: ['xv', 'xvii', 'xviii'],
    images: [{ image: IMG.finale, caption: 'Designers take the final walk' }],
    source: 'CL; F-06, F-07, F-08', verification: 'A',
  },
  {
    id: 'e2025', year: '2025', title: 'A wider runway',
    text: ['A standing-room crowd in the Ruby Ballroom, a season of bridal design, and the first Fashion Forte International, in Jakarta.'],
    series: ['xxiii', 'intl', 'xxiv'],
    images: [{ image: IMG.hallFull, caption: 'Both sides of the runway, full' }],
    source: 'F-12, F-14, F-15', verification: 'P',
  },
  {
    id: 'e2026', year: '2026', title: 'XXVIII and XXIX',
    text: ['Ulysses King’s Threads Across Sands, and a new format built on a single look.'],
    series: ['xxviii', 'xxix'],
    images: [{ image: IMG.bowClose, caption: 'The designer’s bow, Series XXVIII' }],
    source: 'CL', verification: 'A',
  },
  {
    id: 'e2027', year: '2027', title: 'Fifty',
    text: ['Fashion Forte turns fifty on 19 September 2027.'],
    images: [], emphasis: true,
    source: 'CL; F-02', verification: 'A',
  },
]

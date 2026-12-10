import type { Person } from '../types/content'
import { IMG } from './images'

// CL = client-approved documents (docs/client). F-xx = Appendix D.
export const PEOPLE: Person[] = [
  {
    id: 'presa',
    name: 'Nardie Montoya Presa',
    roles: 'Founder · CEO and President · Designer · Producer · Publisher of URBANPage',
    text: [
      'Born in 1952, Presa studied pre-medicine at De La Salle University before fashion won out. At 24, Presa opened a shop in Malate on 25 April 1977, and five months later staged the first Fashion Forte gala.',
      'A gown made of bamboo took Presa to the Singapore Fashion Connection in 1988. Two years later came a move to the United States and twenty-two years abroad. Home again in January 2012, Presa revived Fashion Forte in 2015 with Audie and Joey Espino, and still produces every show.',
    ],
    image: IMG.founder,
    imageCaption: 'Nardie Montoya Presa, Series XXVIII, 27 August 2026',
    source: 'CL; F-20, F-21',
    verification: 'A',
  },
  {
    id: 'espino',
    name: 'Audie Espino',
    roles: 'Director · Co-founder of Philippine Fashion Week',
    text: [
      'A fashion show director from the Philippine Fashion Week circle, Audie Espino has shaped Fashion Forte’s renewed chapter since 2015, from the Crowne Plaza runways to the courtesy call at the Philippine Embassy in Jakarta.',
    ],
    image: IMG.founderDirector,
    imageCaption: 'Nardie Montoya Presa and Audie Espino',
    source: 'CL; F-07, F-15',
    verification: 'A',
  },
  {
    id: 'estocado',
    name: 'Vladimir Estocado',
    roles: 'Editor-in-chief, URBANPage · Marketing and PR',
    text: [
      'Vladimir Estocado edits URBANPage, the magazine that documents the shows and reaches every designer and model, and has sat on the panel that reviews model setcards.',
    ],
    image: IMG.editor,
    imageCaption: 'Vladimir Estocado',
    source: 'F-16, F-17; client photo file name',
    verification: 'P',
  },
]

export const PHILOSOPHY = { quote: 'Fashion is not only what you wear. Fashion is an experience.', by: 'The Fashion Forte philosophy' } // CL

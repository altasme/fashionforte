import { IMG } from './images'

export const PRINT = {
  word: 'In print',
  image: IMG.editor,
  imageCaption: 'Vladimir Estocado, editor-in-chief of URBANPage',
  title: 'URBANPage',
  text: [
    'URBANPage is a printed fashion and lifestyle magazine published by Nardie Montoya Presa and edited by Vladimir Estocado.',
    'It is the event partner of the shows: it covers each Fashion Forte in print, features the designers and models, and every designer and model receives a copy.',
  ],
  link: { label: 'Visit URBANPage', href: 'https://urbanpage.pages.dev' },
  source: 'F-17',
}

export const BEYOND = [
  {
    id: 'jakarta',
    word: 'Jakarta',
    date: '8 February 2025',
    venue: 'Maia Hotel Jakarta',
    title: 'Fashion Forte International',
    text: 'The first Fashion Forte International brought collections by Nardie Presa and Resty Lagare to Jakarta. Before the show, Presa, director Audie Espino and Doods Domingo paid a courtesy call at the Philippine Embassy.',
    link: { label: 'Read the Embassy release', href: 'https://jakartape.dfa.gov.ph/news-announcement/photo-releases/1037-filipino-designers-showcased-at-fashion-forte-in-jakarta' },
    source: 'F-15',
  },
  {
    id: 'top-models',
    word: 'Top Models',
    date: null as string | null,
    venue: 'Featured in URBANPage',
    title: 'A season’s best',
    text: 'Fashion Forte names its Top Models, and URBANPage gives them a feature. Their names appear here once each model agrees.',
    link: null as { label: string; href: string } | null,
    source: 'F-18',
  },
]

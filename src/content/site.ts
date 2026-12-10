export const SITE_MODE = 'preview' as 'preview' | 'launch'

export const ORG = {
  name: 'Fashion Forte',
  founded: '1977-09-19', // F-02, G2
  founder: 'Nardie Montoya Presa', // F-12, F-17, G4
  home: 'Crowne Plaza Manila Galleria, Ortigas Center', // F-08
  city: 'Quezon City',
}

export const NAV = [
  { label: 'Show', href: '#show' },
  { label: 'Join', href: '#join' },
  { label: 'Archive', href: '#archive' },
  { label: 'Since 1977', href: '#since-1977' },
  { label: 'Beyond Manila', href: '#beyond-manila' },
  { label: '50th', href: '#fifty' },
]

export const COPY = {
  ribbon: 'Preview prepared for Fashion Forte by Altaventures',
  cover: {
    headline: ['50 Years', 'of Fashion', 'Excellence'], // client line
    sub: 'A runway for new and established Filipino designers, founded by Nardie Montoya Presa in 1977.', // F-01, F-05
    ctaPrimary: { label: 'Walk in a show', href: '#join' },
    ctaSecondary: { label: 'See the latest show', href: '#show' },
    videoCredit: 'Video: Fashion Forte',
    videoLabel: 'Models walk the Fashion Forte runway in a sequence of collections',
  },
  show: {
    heading: 'Order of Show',
    seriesFallback: 'The latest series',
    nextShowHeading: 'Next show',
    nextShowFallback: 'Next show dates are announced on Facebook first.',
  },
  join: {
    heading: 'Your Walk Starts Here',
    intro: 'Designers, models, partners, and guests: here is how to be part of the next Fashion Forte.',
  },
  archive: { heading: 'Every Series, In Order', floorHeading: 'From the floor', more: 'More series on Facebook' },
  heritage: {
    heading: 'The Mirrored F, Since 1977',
    purpose: 'Fashion Forte gives new designers a proper hotel runway, alongside established names, several times a year.', // F-05, F-06
    roles: 'Designer, producer, publisher of URBANPage', // F-21
    bio: [
      'Nardie Montoya Presa founded Fashion Forte in 1977, with a first show at the Philippine Plaza. In the 1980s a bamboo design by Presa won an international contest.', // F-01, F-03, F-20
      'After more than two decades in California, Presa came home and found emerging designers limited to malls and clubs. Fashion Forte became their hotel runway.', // F-04, F-05
    ],
  },
  beyond: { heading: 'Beyond Manila' },
  fifty: {
    numeral: '50',
    series: 'Series L',
    heading: 'Fifty Years On',
    date: '19 September 2027',
    sub: 'Fashion Forte turns fifty. The celebration will honour the designers, models, and partners who made it.',
  },
  footer: {
    closing: 'See you on the runway.',
    credits: [
      'Photography from the Fashion Forte archive, shared by the Fashion Forte team.',
      'Runway video: Fashion Forte. Stage photograph: John Co.',
    ],
  },
}

export const CONTACT = {
  facebook: 'https://www.facebook.com/profile.php?id=61586524982941',
  facebookName: 'Fashion Forte 1977',
  messenger: 'https://m.me/61586524982941', // PG3: test before launch
  phone: { display: '+63 905 311 7342', tel: '+639053117342' },
  email: 'vladfashionphotographyph@gmail.com', // PG3, G5
  emailOwner: 'Vladimir Estocado, media and partnerships',
}

export const SEO = {
  title: 'Fashion Forte · 50 years of the runway, 1977 to 2027',
  description:
    'Fashion Forte, the runway for new and established Filipino designers founded by Nardie Montoya Presa in 1977, turns fifty on 19 September 2027.',
  ogImage: '/og.jpg',
}

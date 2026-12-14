// Sources: CL = client-approved documents in docs/client (class A); F-xx = Appendix D ledger (class P).
export const SITE_MODE = 'preview' as 'preview' | 'launch'

export const ORG = {
  name: 'Fashion Forte',
  founded: '1977-09-19', // CL, F-02
  founder: 'Nardie Montoya Presa', // CL
  home: 'Crowne Plaza Manila Galleria, Ortigas Center', // CL, F-08
  city: 'Quezon City',
}

export const NAV = [
  { label: 'People', href: '#people' },
  { label: 'Runway', href: '#show' },
  { label: 'Legacy', href: '#legacy' },
  { label: 'Beyond Manila', href: '#beyond-manila' },
  { label: 'Archive', href: '#archive' },
  { label: 'Join', href: '#join' },
  { label: '50th', href: '#fifty' },
]

export const COPY = {
  ribbon: 'Preview prepared for Fashion Forte by Altaventures',
  cover: {
    headline: ['50 Years', 'of Fashion', 'Excellence'], // client line
    sub: 'Founded by Nardie Montoya Presa on 19 September 1977, Fashion Forte gives Filipino designers, new and established, a hotel runway of their own. In 2027 it turns fifty.', // CL
    ctaPrimary: { label: 'Walk in a show', href: '#join' },
    ctaSecondary: { label: 'Read the fifty years', href: '#legacy' },
    videoCredit: 'Video: Fashion Forte',
    videoLabel: 'Models walk the Fashion Forte runway in a sequence of collections',
    years: ['1977', '2027'],
    facts: [
      { k: 'First show', v: 'Philippine Plaza, 1977' },
      { k: 'Home', v: 'Crowne Plaza Manila Galleria' },
      { k: 'The 50th', v: '19 September 2027' },
    ],
    skip: 'Skip intro',
  },
  about: {
    heading: 'A Runway With a Legacy',
    lead: 'Fashion Forte began as one young designer’s gala in 1977. Fifty years on, it is where Filipino talent gets a proper runway.',
    body: [
      'Nardie Montoya Presa staged the first Fashion Forte at the Philippine Plaza on 19 September 1977, in the hotel later known as the Westin and then the Sofitel Philippine Plaza. It was meant as more than a show: an evening where designers, models, the press and Manila society met around the clothes.', // CL
      'That idea has held through every chapter. Fashion Forte puts professional, independent, student and emerging designers on a hotel runway beside established names, and gives aspiring models, photographers, stylists and makeup artists a real production to learn from.', // CL
      'Its home today is Crowne Plaza Manila Galleria in Ortigas Center, most often the Ruby Ballroom, with some presentations at Holiday Inn Manila Galleria.', // CL
    ],
    facts: [
      { k: 'Founded', v: '19 September 1977' },
      { k: 'First gala', v: 'Luzon-Visayas Ballroom, Philippine Plaza' },
      { k: 'Founder, CEO and President', v: 'Nardie Montoya Presa' },
      { k: 'Director', v: 'Audie Espino' },
      { k: 'Home', v: 'Ruby Ballroom, Crowne Plaza Manila Galleria' },
      { k: 'Editions', v: 'Monthly, quarterly and special shows' },
    ],
    forte: {
      word: 'forte',
      phonetic: '/ˈfɔːr.teɪ/  noun',
      meaning: 'A person’s particular strength: the talent they do best.',
      question: 'What’s your forte?',
      note: 'Every Fashion Forte show asks it of the people on the runway.',
    },
  },
  people: { heading: 'The People Behind the Runway', more: 'And the designers, models, dressmakers, photographers and partners the 50th honours.' },
  show: {
    heading: 'The Runway',
    walkLabel: 'The closing walk',
    walkHint: 'Scroll to walk the look down the runway',
    bowCaption: 'The designer’s bow',
    curtainCaption: 'Curtain call',
    nextShowHeading: 'The next show',
    nextShowFallback: 'Dates are announced on Facebook first.',
  },
  legacy: {
    heading: 'Fifty Years, Page by Page',
    intro: 'Fashion Forte’s story has a beginning in Malate, two decades of silence, a homecoming and a revival. Here it is in order, with only what can be shown.',
    seriesLabel: 'In the programme',
  },
  beyond: { heading: 'Beyond Manila' },
  archive: {
    heading: 'The Archive',
    intro: 'Photographs from the runway, the room and the years before. Choose a shelf, then open any photograph.',
    all: 'Everything',
    more: 'Every album on Facebook',
    countLabel: 'photographs',
  },
  join: {
    heading: 'Your Walk Starts Here',
    question: 'What’s your forte?',
    intro: 'Choose what you do. Each answer opens a real conversation with the Fashion Forte team.',
    nightHeading: 'A Fashion Forte night',
    nightNote: 'Times follow each show’s announcement.',
    directions: 'Get directions',
    faqHeading: 'Asked often',
  },
  fifty: {
    numeral: '50',
    series: 'Series L',
    heading: 'The Golden Anniversary',
    date: '19 September 2027',
    sub: 'From one gala at the Philippine Plaza to fifty years of runways. On 19 September 2027, Fashion Forte celebrates the people who made it.', // CL
    philosophy: 'Talent meets opportunity, creativity meets discipline, and passion becomes a legacy.', // CL
    tagline: ['Celebrating the Past.', 'Inspiring the Present.', 'Creating the Future.'], // CL
    honourHeading: 'The 50th honours',
    share: { label: 'Share a photo or memory', note: 'Old programmes, prints and stories help complete the archive.' },
    hashtag: '#FashionForte50',
  },
  plates: {
    room: { caption: 'Before the doors open, Crowne Plaza Manila Galleria', line: 'The room' },
    bows: { caption: 'Roses for the curtain call', line: 'The bow' },
    white: { caption: 'Layered capes in white and silver', line: 'Your walk' },
  },
  footer: {
    closing: 'See you on the runway.',
    credits: [
      'Photography from the Fashion Forte archive, shared by the Fashion Forte team. House photograph: Norberto J. Briones. Stage photograph: John Co.',
      'Runway video: Fashion Forte.',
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
  maps: 'https://www.google.com/maps/search/?api=1&query=Crowne+Plaza+Manila+Galleria',
}

export const SEO = {
  title: 'Fashion Forte · 50 years of the runway, 1977 to 2027',
  description:
    'Fashion Forte, the runway founded by Nardie Montoya Presa on 19 September 1977 for new and established Filipino designers, turns fifty in 2027. Its people, its shows and its fifty years.',
  siteUrl: 'https://fashionforte.altasme.com', // staging on the Altaventures subdomain; becomes the client domain at G7
  ogImage: '/og.jpg',
  ogImageAlt: 'Fashion Forte, 50 Years of Fashion Excellence, 1977 to 2027: the gold mirrored-F mark beside three runway looks.',
}

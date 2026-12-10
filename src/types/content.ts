export type Verification = 'P' | 'A'

export type ImageRef = {
  id: string
  alt: string
  focal?: { x: number; y: number }
  credit: string | null
  rightsConfirmed: boolean
  subjectsNamed: string[]
  possibleMinor: boolean
}

export type Look = {
  id: string
  number: number
  image: ImageRef
  caption: string
  span: 'tall' | 'wide' | 'small'
  published: boolean
}

export type SeriesEntry = {
  id: string
  numeral: string
  date: string | null
  venue: string | null
  note: string
  tag?: string
  source: string
  verification: Verification
  published: boolean
}

export type Milestone = {
  id: string
  yearLabel: string
  title: string
  text: string
  images: { image: ImageRef; caption: string }[]
  emphasis?: boolean
  source: string
  verification: Verification
}

export type Credit = { role: string; name: string }

export type Era = {
  id: string
  year: string
  title: string
  text: string[]
  images: { image: ImageRef; caption: string }[]
  series?: string[] // ids from SERIES shown as programme rows inside this era
  aside?: { label: string; text: string }
  emphasis?: boolean
  source: string
  verification: Verification
}

export type Person = {
  id: string
  name: string
  roles: string
  text: string[]
  image: ImageRef
  imageCaption: string
  source: string
  verification: Verification
}

export type GalleryCategory = { id: string; label: string }
export type GalleryItem = { image: ImageRef; caption: string; category: string; label?: string }

export type Forte = {
  id: string
  verb: string
  who: string
  text: string
  note?: string
  cta: { mode: 'messenger' | 'mailto' | 'tel' | 'follow'; label: string; subject?: string }
  image: ImageRef
}

export type Faq = { q: string; a: string }

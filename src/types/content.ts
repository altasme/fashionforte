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

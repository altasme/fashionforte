import { SITE_MODE } from './site'
import { LATEST_SHOW } from './show'
import { SERIES, GALLERY, GALLERY_CATEGORIES } from './archive'
import { ERAS } from './heritage'
import { PEOPLE } from './people'
import { EVENTS } from './events'
import { visible, visibleImage, isUpcoming } from '../lib/publish'

export * from './site'
export * from './config'
export { FORTES, SHOW_NIGHT, FAQ } from './join'
export { BEYOND, PRINT } from './beyond'
export { HONOUR } from './fifty'
export { PHILOSOPHY } from './people'

export const getShow = () => ({ ...LATEST_SHOW, walk: LATEST_SHOW.walk.filter(visibleImage) })
export const getSeries = () => SERIES.filter((s) => s.published && visible(s.verification, SITE_MODE))
export const getPeople = () => PEOPLE.filter((p) => visible(p.verification, SITE_MODE) && visibleImage(p.image))
export const getEras = () => {
  const series = getSeries()
  return ERAS.filter((e) => visible(e.verification, SITE_MODE)).map((e) => ({
    ...e,
    images: e.images.filter((i) => visibleImage(i.image)),
    rows: (e.series ?? []).map((id) => series.find((s) => s.id === id)).filter((s): s is NonNullable<typeof s> => !!s),
  }))
}
// A shelf with fewer than three photographs stays hidden until there is enough to show (V2 brief, chapter 07).
export const getGallery = () => {
  const items = GALLERY.filter((g) => visibleImage(g.image))
  const categories = GALLERY_CATEGORIES.filter((c) => items.filter((i) => i.category === c.id).length >= 3)
  return { items: items.filter((i) => categories.some((c) => c.id === i.category)), categories }
}
export const getEvents = () => EVENTS.filter((e) => isUpcoming(e.dateISO))

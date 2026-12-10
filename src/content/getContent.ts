import { SITE_MODE } from './site'
import { LATEST_SHOW } from './show'
import { SERIES, FLOOR } from './archive'
import { MILESTONES } from './heritage'
import { EVENTS } from './events'
import { visible, visibleImage, isUpcoming } from '../lib/publish'

export * from './site'
export * from './config'
export { JOIN_ROWS } from './join'
export { BEYOND, PRINT } from './beyond'

export const getShow = () => ({
  ...LATEST_SHOW,
  looks: LATEST_SHOW.looks.filter((l) => l.published && visibleImage(l.image)),
})
export const getSeries = () => SERIES.filter((s) => s.published && visible(s.verification, SITE_MODE))
export const getFloor = () => FLOOR.filter((f) => visibleImage(f.image))
export const getMilestones = () =>
  MILESTONES.filter((m) => visible(m.verification, SITE_MODE)).map((m) => ({ ...m, images: m.images.filter((i) => visibleImage(i.image)) }))
export const getEvents = () => EVENTS.filter((e) => isUpcoming(e.dateISO))

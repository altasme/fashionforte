import type { Look } from '../types/content'
import { IMG } from './images'

// Captions describe the garment only; designer and model names wait for consent (C3).
export const LATEST_SHOW = {
  numeral: null as string | null, // PG4: read from the Facebook album title. Not taken from the competitor (Q-07)
  date: null as string | null,
  venue: 'Crowne Plaza Manila Galleria', // F-08
  credits: [{ role: 'Directed by', name: 'Audie Espino', source: 'F-07' }], // C9
  creditsImage: IMG.founderDirector,
  looks: [
    { id: 'l1', number: 1, image: IMG.whiteWalk, caption: 'White on white, a barong line cut as a suit', span: 'tall', published: true },
    { id: 'l2', number: 2, image: IMG.whiteDetail, caption: 'Sheer embroidered panels, ivory over white', span: 'small', published: true },
    { id: 'l3', number: 3, image: IMG.denimWalk, caption: 'Indigo denim, cropped jacket and wide leg', span: 'tall', published: true },
    { id: 'l4', number: 4, image: IMG.whiteTrio, caption: 'Layered capes in white and silver', span: 'wide', published: true },
    { id: 'l5', number: 5, image: IMG.menswear, caption: 'Menswear in washed denim', span: 'wide', published: true },
    { id: 'l6', number: 6, image: IMG.bow, caption: 'The designer takes a bow', span: 'small', published: true },
  ] as Look[],
  curtainCall: { image: IMG.lineup, caption: 'Curtain call' },
}

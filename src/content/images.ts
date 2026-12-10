import type { ImageRef } from '../types/content'

const FF = 'Fashion Forte archive'

const img = (id: string, alt: string, extra: Partial<ImageRef> = {}): ImageRef => ({
  id,
  alt,
  credit: FF,
  rightsConfirmed: true, // supplied by the client for the preview; G3 confirms per image at launch
  subjectsNamed: [],
  possibleMinor: false,
  ...extra,
})

export const IMG = {
  whiteWalk: img('look-white-walk', 'A model walks the runway in an all white barong-inspired suit with a beaded necklace', { focal: { x: 0.5, y: 0.4 } }),
  whiteDetail: img('look-white-detail', 'Close view of an ivory jacket with sheer embroidered panels over a white shirt', { focal: { x: 0.5, y: 0.3 } }),
  denimWalk: img('look-denim-walk', 'A model in an indigo denim jacket and wide jeans walks toward the camera', { focal: { x: 0.5, y: 0.45 } }),
  whiteTrio: img('look-white-trio', 'Three models in white and silver layered capes and wide trousers on the runway', { focal: { x: 0.45, y: 0.5 } }),
  menswear: img('look-menswear', 'Four male models in open denim jackets and jeans walk the runway', { focal: { x: 0.5, y: 0.5 } }),
  bow: img('bow-flowers', 'A designer in a periwinkle jacket takes a bow on the runway holding pink flowers', { focal: { x: 0.5, y: 0.35 } }),
  lineup: img('lineup', 'Designers and models line up on the runway for the curtain call', { focal: { x: 0.5, y: 0.5 } }),
  finale: img('finale', 'Designers holding bouquets take the final walk as the audience applauds', { focal: { x: 0.5, y: 0.45 } }),
  modelsWalk: img('models-walk', 'A model in a white suit walks under the runway lights', { focal: { x: 0.5, y: 0.35 } }),
  designerSash: img('designer-sash', 'A man in a sheer black shirt with a draped yellow sash stands before the Fashion Forte monogram', { focal: { x: 0.5, y: 0.35 } }),
  hallFull: img('hall-full', 'A full ballroom seated on both sides of a long parquet runway', { focal: { x: 0.5, y: 0.6 } }),
  hallRunway: img('hall-runway', 'The audience on both sides of the runway beneath the Fashion Forte monogram', { focal: { x: 0.5, y: 0.5 } }),
  hallBlue: img('hall-blue', 'A packed ballroom faces a lit runway and the Fashion Forte monogram', { focal: { x: 0.5, y: 0.5 } }),
  rehearsal: img('rehearsal', 'Models in evening gowns wait along the runway during rehearsal', { focal: { x: 0.5, y: 0.5 } }),
  stageLineup: img('stage-lineup', 'A line of models in white trousers on a lit stage', { credit: 'John Co', focal: { x: 0.5, y: 0.5 } }),
  founder: img('founder', 'Nardie Montoya Presa, in black with white framed glasses, before a red velvet curtain', { subjectsNamed: ['Nardie Montoya Presa'], focal: { x: 0.5, y: 0.3 } }),
  founderDirector: img('founder-director', 'Nardie Montoya Presa and director Audie Espino at a Fashion Forte show', { subjectsNamed: ['Nardie Montoya Presa', 'Audie Espino'], focal: { x: 0.6, y: 0.35 } }),
  programme1983: img('programme-1983', 'A worn printed programme cover with three figures in 1980s fashion and the name Nardie M. Presa', { focal: { x: 0.5, y: 0.4 } }),
  earlyNavy: img('early-navy', 'An early Fashion Forte finale on a stage dressed for A Night with the Navy', { focal: { x: 0.5, y: 0.5 } }),
  earlyPurple: img('early-purple', 'Models in purple evening wear beneath a Nardie Presa banner at an early show', { focal: { x: 0.5, y: 0.5 } }),
  editor: img('editor', 'Vladimir Estocado seated in a patterned jacket against a pink backdrop', { subjectsNamed: ['Vladimir Estocado'], focal: { x: 0.5, y: 0.35 } }),
}

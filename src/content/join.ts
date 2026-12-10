import { CTA } from './config'
import { IMG } from './images'

export const JOIN_ROWS = [
  { id: 'designers', who: 'Designers', text: 'Show a collection on a Fashion Forte runway, alongside new and established designers.', cta: CTA.designers, image: IMG.designerSash },
  { id: 'models', who: 'Models', text: 'Casting is reviewed by the Fashion Forte panel. Send your setcard by Messenger.', cta: CTA.models, image: IMG.modelsWalk }, // F-16
  { id: 'partners', who: 'Sponsors and media', text: 'Partner with Fashion Forte for the season and the 50th.', cta: CTA.partners, image: IMG.hallFull },
  { id: 'guests', who: 'Guests', text: 'Shows are held at Crowne Plaza Manila Galleria. Dates are announced on Facebook.', cta: CTA.guests, image: IMG.hallRunway },
]

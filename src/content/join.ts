import type { Forte, Faq } from '../types/content'
import { CTA } from './config'
import { IMG } from './images'

// CL = client-approved trivia and profile (docs/client/FashionForte_1977.md).
export const FORTES: Forte[] = [
  { id: 'designers', verb: 'I design', who: 'Designers', text: 'Professional, independent, student or self-taught: Fashion Forte has room for your collection beside established names. Tell us about it.', cta: CTA.designers, image: IMG.bowClose },
  { id: 'models', verb: 'I model', who: 'Models', text: 'Casting is reviewed by the Fashion Forte panel. Send your setcard by Messenger and say which show you are aiming for.', note: 'Models under 18 take part only through a parent or guardian, who makes the first contact.', cta: CTA.models, image: IMG.walkNear },
  { id: 'creatives', verb: 'I create', who: 'Photographers, stylists and makeup artists', text: 'Every show is a production. If you shoot, style or paint faces, tell us what you do and send a few pictures of your work.', cta: CTA.creatives, image: IMG.stageSet },
  { id: 'partners', verb: 'I sponsor or report', who: 'Sponsors and media', text: 'Partner with Fashion Forte for the season and for the 50th, or ask for accreditation to cover a show.', cta: CTA.partners, image: IMG.hallWide },
  { id: 'guests', verb: 'I want to watch', who: 'Guests', text: 'Dates are announced on the Fashion Forte Facebook page first. Follow it, then plan your night with the guide below.', cta: CTA.guests, image: IMG.crowd },
]

export const SHOW_NIGHT = [
  { time: 'Thursday', label: 'The usual show night', text: 'Special editions and anniversaries can fall on other days.' },
  { time: '6:00 PM', label: 'Cocktails', text: 'Guests arrive, meet and take photographs before the doors.' },
  { time: '7:00 PM', label: 'The runway', text: 'About an hour, depending on how many designers and collections are on the programme.' },
  { time: 'Venue', label: 'Ruby Ballroom', text: 'Crowne Plaza Manila Galleria, Ortigas Center, Quezon City. Some presentations take place at Holiday Inn Manila Galleria.' },
]

export const FAQ: Faq[] = [
  { q: 'What is Fashion Forte?', a: 'A long-running Philippine fashion show series that presents designers, runway models and creative talent in produced shows. It was founded by Nardie Montoya Presa on 19 September 1977.' },
  { q: 'Where was the first show?', a: 'In the Luzon-Visayas Ballroom of the Philippine Plaza, the hotel later known as the Westin and then the Sofitel Philippine Plaza.' },
  { q: 'Who can show a collection?', a: 'Professional, independent, student, aspiring and self-taught designers. The number of designers changes with each edition.' },
  { q: 'How often are there shows?', a: 'It depends on the production calendar: monthly, quarterly, or as special and semiannual editions.' },
  { q: 'What does “forte” mean?', a: 'A person’s particular strength or talent. “What’s your forte?” asks what you do best, and what you can bring to the runway.' },
  { q: 'What does Fashion Forte stand for?', a: 'Beauty, creativity, discipline, commitment, professionalism, teamwork, innovation and focus.' },
  { q: 'Is it part of Philippine Fashion Week?', a: 'No. Director Audie Espino is a co-founder of Philippine Fashion Week, but the two are separate platforms.' },
]

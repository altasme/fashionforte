import type { Credit } from '../types/content'
import { IMG } from './images'

// Series XXVIII: CL (client documents) and the date stamp on the client's portrait booth photograph.
export const LATEST_SHOW = {
  numeral: 'XXVIII',
  date: '27 August 2026',
  venue: 'Crowne Plaza Manila Galleria',
  summary: 'In the finale of Series XXVIII, Ulysses King’s collection Threads Across Sands featured Sergio Azuaga, Man of the World 2024.',
  credits: [
    { role: 'Directed by', name: 'Audie Espino' },
    { role: 'Collection', name: 'Threads Across Sands, Ulysses King' },
    { role: 'Finale', name: 'Sergio Azuaga, Man of the World 2024' },
    { role: 'Produced by', name: 'Nardie Montoya Presa' },
  ] as Credit[],
  // One look, frame by frame, as it walks toward the camera.
  walk: [IMG.walkFar, IMG.modelsWalk, IMG.walkNear, IMG.whiteWalk, IMG.whiteDetail, IMG.walkClose],
  walkCaption: 'Ulysses King · Threads Across Sands',
  bow: IMG.bowClose,
  curtainCall: IMG.lineup,
  next: {
    numeral: 'XXIX',
    format: '1 Model. 1 Designer. 1 Look.',
    text: 'Series XXIX followed with a new format: each designer and model pair builds a single look together, and the runway shows how one garment can carry a whole idea.',
  },
}

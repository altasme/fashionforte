import type { Milestone } from '../types/content'
import { IMG } from './images'

export const MILESTONES: Milestone[] = [
  { id: 'm1977', yearLabel: '1977', title: 'Born at the Philippine Plaza', text: 'Nardie Presa founds Fashion Forte, with a first show at the hotel now known as Sofitel Philippine Plaza.', images: [{ image: IMG.earlyNavy, caption: 'An early Fashion Forte finale, A Night with the Navy' }], source: 'F-01, F-03', verification: 'P' },
  { id: 'm1980s', yearLabel: '1980s', title: 'A bamboo design wins abroad', text: 'A bamboo design by Presa wins an international contest.', images: [{ image: IMG.programme1983, caption: 'Programme, Philippine Plaza Grand Ballroom, 16 January 1983' }, { image: IMG.earlyPurple, caption: 'An early Nardie Presa collection' }], source: 'F-20; client-supplied programme', verification: 'P' },
  { id: 'mca', yearLabel: 'California', title: 'Two decades away', text: 'Presa builds a practice in the United States for more than two decades.', images: [], source: 'F-04', verification: 'P' },
  { id: 'mhome', yearLabel: 'Homecoming', title: 'A hotel runway for new designers', text: 'Home again, Presa sees new designers showing in malls and clubs, and gives them a hotel runway.', images: [], source: 'F-04, F-05', verification: 'P' },
  { id: 'm2022', yearLabel: '2022 on', title: 'The numbered series', text: 'Several shows a year at Crowne Plaza Manila Galleria, directed by Audie Espino.', images: [{ image: IMG.finale, caption: 'Designers take the final walk' }], source: 'F-06, F-07, F-08', verification: 'P' },
  { id: 'm2025', yearLabel: '2025', title: 'Fashion Forte International', text: 'The series travels to Jakarta.', images: [], source: 'F-15', verification: 'P' },
  { id: 'm2027', yearLabel: '2027', title: 'The 50th', text: 'Fashion Forte turns fifty on 19 September 2027.', images: [], emphasis: true, source: 'F-02', verification: 'P' },
]

import type { ImageRef, Verification } from '../types/content'

// The only visibility gate (CLAUDE.md 7.7).
export function visible(v: Verification, mode: 'preview' | 'launch') {
  return mode === 'preview' ? v === 'P' || v === 'A' : v === 'A'
}

export function visibleImage(img: ImageRef) {
  if (!img.rightsConfirmed) return false
  if (img.possibleMinor) return false
  return true
}

export function isUpcoming(dateISO: string, now = Date.now()) {
  return Date.parse(dateISO) > now
}

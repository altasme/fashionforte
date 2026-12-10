// Allowlisted conversion events, no personal data. Pushes to dataLayer only until C11 supplies an ID.
type EventName = 'cta_click' | 'viewer_open' | 'nav_click' | 'archive_filter'
declare global {
  interface Window { dataLayer?: unknown[] }
}
export function track(event: EventName, params: Record<string, string> = {}) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...params })
}

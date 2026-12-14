// Serves the prerendered site from Workers KV (keys are paths under dist/, written by scripts/deploy.sh).
const TYPES = {
  html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8',
  json: 'application/json', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml',
  woff2: 'font/woff2', mp4: 'video/mp4', txt: 'text/plain; charset=utf-8', webmanifest: 'application/manifest+json',
}

const BASE_HEADERS = {
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
}

function keyFor(pathname) {
  let p = decodeURIComponent(pathname).replace(/^\/+/, '')
  if (p === '' ) return 'index.html'
  if (p.endsWith('/')) p = p.slice(0, -1)
  if (!p.includes('.')) return `${p}.html`
  return p
}

function cacheFor(key) {
  if (key.startsWith('assets/')) return 'public, max-age=31536000, immutable'
  if (key.startsWith('images/')) return 'public, max-age=604800'
  return 'public, max-age=0, must-revalidate'
}

export default {
  async fetch(request, env) {
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405 })
    const url = new URL(request.url)
    const key = keyFor(url.pathname)
    let body = await env.SITE.get(key, 'arrayBuffer')
    let status = 200
    let servedKey = key
    if (body === null) {
      body = await env.SITE.get('404.html', 'arrayBuffer')
      status = 404
      servedKey = '404.html'
    }
    const ext = servedKey.split('.').pop()
    const headers = new Headers({ ...BASE_HEADERS, 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': cacheFor(servedKey), 'Accept-Ranges': 'bytes' })
    const range = request.headers.get('Range')
    if (status === 200 && range) {
      const m = /bytes=(\d*)-(\d*)/.exec(range)
      if (m) {
        const size = body.byteLength
        let start = m[1] ? parseInt(m[1], 10) : size - parseInt(m[2], 10)
        let end = m[1] && m[2] ? parseInt(m[2], 10) : size - 1
        if (!m[1]) end = size - 1
        if (start >= size || start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } })
        headers.set('Content-Range', `bytes ${start}-${end}/${size}`)
        return new Response(request.method === 'HEAD' ? null : body.slice(start, end + 1), { status: 206, headers })
      }
    }
    return new Response(request.method === 'HEAD' ? null : body, { status, headers })
  },
}

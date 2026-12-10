import manifest from '../content/images.generated.json'

type Entry = { width: number; height: number; widths: number[] }
const M = manifest as Record<string, Entry>

export function imageSet(id: string) {
  const e = M[id]
  if (!e) throw new Error(`Unknown image ${id}`)
  const src = (w: number) => `/images/photos/${id}-${w}.webp`
  return {
    width: e.width,
    height: e.height,
    src: src(e.widths[Math.min(1, e.widths.length - 1)]),
    srcSet: e.widths.map((w) => `${src(w)} ${w}w`).join(', '),
    largest: src(e.widths[e.widths.length - 1]),
  }
}

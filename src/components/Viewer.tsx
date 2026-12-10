import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { ImageRef } from '../types/content'
import { imageSet } from '../lib/images'
import { setScrollLocked } from '../motion/lenis'

type Item = { image: ImageRef; caption: string }
type Props = { items: Item[]; index: number; onIndex: (i: number) => void; onClose: () => void; label?: string }

export function Viewer({ items, index, onIndex, onClose, label = 'Frame' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const startX = useRef<number | null>(null)
  const item = items[index]
  const step = (d: number) => onIndex((index + d + items.length) % items.length)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const main = document.querySelector('main')
    main?.setAttribute('inert', '')
    setScrollLocked(true)
    ref.current?.querySelector<HTMLElement>('button')?.focus()
    return () => {
      main?.removeAttribute('inert')
      setScrollLocked(false)
      opener?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'Tab') {
        const f = Array.from(ref.current?.querySelectorAll<HTMLElement>('button') ?? [])
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus() }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  const set = imageSet(item.image.id)
  // Rendered on <body>, outside <main>: <main> is made inert while the viewer is open,
  // so a viewer inside it could not be clicked.
  return createPortal(
    <div
      ref={ref}
      className="viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`${label} viewer`}
      onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (startX.current === null) return
        const dx = e.changedTouches[0].clientX - startX.current
        if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1)
        startX.current = null
      }}
    >
      <div className="viewer-bar">
        <span className="runhead num" aria-live="polite">
          {label} {String(index + 1).padStart(2, '0')} of {String(items.length).padStart(2, '0')}
        </span>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close viewer">
          <X size={22} strokeWidth={1.25} aria-hidden="true" />
        </button>
      </div>
      <div className="viewer-stage">
        <img key={item.image.id} src={set.largest} alt={item.image.alt} width={set.width} height={set.height} />
      </div>
      <div className="viewer-bar">
        <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label={`Previous ${label.toLowerCase()}`}>
          <ChevronLeft size={26} strokeWidth={1.25} aria-hidden="true" />
        </button>
        <div className="text-center">
          <p className="display text-[19px]">{item.caption}</p>
          {item.image.credit && <p className="runhead mt-1 text-[#a3a3a3]">Photo: {item.image.credit}</p>}
        </div>
        <button type="button" className="icon-btn" onClick={() => step(1)} aria-label={`Next ${label.toLowerCase()}`}>
          <ChevronRight size={26} strokeWidth={1.25} aria-hidden="true" />
        </button>
      </div>
    </div>
  , document.body)
}

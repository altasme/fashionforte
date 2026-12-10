import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { COPY, SITE_MODE } from '../content/site'

export function PreviewRibbon() {
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    try {
      if (sessionStorage.getItem('ff-ribbon') === '0') setHidden(true)
    } catch {}
  }, [])
  if (SITE_MODE !== 'preview' || hidden) return null
  return (
    <div className="ribbon" role="note">
      {COPY.ribbon}
      <button
        type="button"
        aria-label="Hide the preview notice"
        onClick={() => {
          setHidden(true)
          try { sessionStorage.setItem('ff-ribbon', '0') } catch {}
        }}
      >
        <X size={14} strokeWidth={1.5} aria-hidden="true" />
      </button>
    </div>
  )
}

import { useEffect, useState } from 'react'

export type Remaining = { days: number; hours: number; minutes: number; seconds: number; done: boolean }

export function remaining(target: number, now: number): Remaining {
  const ms = Math.max(0, target - now)
  return {
    days: Math.floor(ms / 864e5),
    hours: Math.floor((ms % 864e5) / 36e5),
    minutes: Math.floor((ms % 36e5) / 6e4),
    seconds: Math.floor((ms % 6e4) / 1e3),
    done: ms === 0,
  }
}

export function useCountdown(targetISO: string) {
  const target = Date.parse(targetISO)
  const [value, setValue] = useState<Remaining | null>(null)
  useEffect(() => {
    let timer: number
    const tick = () => {
      setValue(remaining(target, Date.now()))
      if (document.visibilityState === 'visible') timer = window.setTimeout(tick, 1000 - (Date.now() % 1000))
    }
    const onVis = () => {
      window.clearTimeout(timer)
      if (document.visibilityState === 'visible') tick()
    }
    tick()
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [target])
  return value
}

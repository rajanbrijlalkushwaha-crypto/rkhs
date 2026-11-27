import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

// How long the logo loader stays on screen, at least, on first open and on every page change.
export const LOADER_MS = 1000

export default function PageLoader() {
  const { pathname } = useLocation()
  const [run, setRun] = useState(0) // changes on every page change, restarts the bar
  const [phase, setPhase] = useState('show') // show -> hide -> off

  useEffect(() => {
    let cancelled = false
    setRun((r) => r + 1)
    setPhase('show')

    let offTimer
    const hideTimer = setTimeout(() => {
      if (cancelled) return
      setPhase('hide')
      offTimer = setTimeout(() => !cancelled && setPhase('off'), 350)
    }, LOADER_MS)
    return () => {
      cancelled = true
      clearTimeout(hideTimer)
      clearTimeout(offTimer)
    }
  }, [pathname])

  // Stop the page scrolling behind the loader.
  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', phase !== 'off')
  }, [phase])

  if (phase === 'off') return null

  return (
    <div className={`page-loader ${phase === 'hide' ? 'hide' : ''}`} role="status" aria-live="polite" aria-label="Loading RK Hydrotesting Service">
      <div className="pl-logo">
        <span className="pl-ring" />
        <img src="/rk-logo-sm.png" alt="" />
      </div>
      <strong className="pl-name">
        <span>RK</span> Hydrotesting Service
      </strong>
      <div className="pl-bar">
        <div key={run} style={{ animationDuration: `${LOADER_MS}ms` }} />
      </div>
    </div>
  )
}

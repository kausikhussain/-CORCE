import { useEffect, useState } from 'react'
import './Loader.css'

const Loader = () => {
  const [phase, setPhase] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done'
    }
    return 'loading'
  })

  useEffect(() => {
    if (phase === 'done') return undefined

    const exitTimer = setTimeout(() => setPhase('exiting'), 420)
    const doneTimer = setTimeout(() => setPhase('done'), 780)
    return () => {
      clearTimeout(exitTimer)
      clearTimeout(doneTimer)
    }
  }, [phase])

  if (phase === 'done') return null

  return (
    <div className={`loader ${phase === 'exiting' ? 'is-exiting' : ''}`} aria-hidden="true">
      <div className="loader-inner">
        <div className="loader-logo">
          ÉCORCE
          <span>.</span>
          <svg className="loader-logo-leaf" width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M4 20c0-8 6-14 14-14 0 8-6 14-14 14Z" fill="#4CAF50" />
          </svg>
        </div>
        <p className="loader-sub">Haute Parfumerie Botanique</p>
        <div className="loader-bar">
          <div className="loader-bar-fill" />
        </div>
      </div>
    </div>
  )
}

export default Loader

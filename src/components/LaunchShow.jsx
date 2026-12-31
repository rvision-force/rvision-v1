import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import flistoIcon from '../assets/flisto-icon.png'
import { Celebration } from './Celebration'
import { FREE_TRIAL, STANDARD_PLAN } from '../config/flisto'

// Full-screen moment: the last ten seconds, then the reveal.
export function LaunchShow({ secondsLeft, downloadUrl, onClose }) {
  const live = secondsLeft === 0
  const [burst, setBurst] = useState(0)

  // no scrollbar in the shot
  useEffect(() => {
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (!live) return
    const id = setInterval(() => setBurst((n) => n + 1), 1600)
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      clearInterval(id)
      window.removeEventListener('keydown', onKey)
    }
  }, [live, onClose])

  return createPortal(
    <div className="ls" role="dialog" aria-modal="true" aria-label="Flisto launch" data-lenis-prevent>
      {!live ? (
        <div className="ls-center">
          <span className="ls-kicker">Flisto launches in</span>
          <strong key={secondsLeft} className="ls-count">
            {secondsLeft}
          </strong>
        </div>
      ) : (
        <>
          <Celebration burst={burst} />
          <div className="ls-flash" />
          <div className="ls-rays" />
          <div className="ls-center ls-reveal">
            <img src={flistoIcon} alt="" />
            <span className="ls-kicker">🎆 Happy New Year! 🎆</span>
            <h2>
              Flisto is <em>LIVE</em>
            </h2>
            <p>Secure · Fast · Reliable</p>
            <span className="ls-price">
              🎁 Free {FREE_TRIAL.days}-day trial for the first {FREE_TRIAL.customers} customers
              <small>
                Then {STANDARD_PLAN.pkr} (about {STANDARD_PLAN.usd}) / {STANDARD_PLAN.period}
              </small>
            </span>
            <div className="ls-actions">
              <a href={downloadUrl} className="rv-btn rv-btn-orange rv-btn-lg">
                Download for Windows
              </a>
              <button type="button" className="rv-btn rv-btn-glass rv-btn-lg" onClick={onClose}>
                Continue to site
              </button>
            </div>
          </div>
        </>
      )}
    </div>,
    document.body
  )
}

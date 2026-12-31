import { useCallback, useEffect, useState } from 'react'
import flistoIcon from '../assets/flisto-icon.png'
import { Celebration } from './Celebration'
import { LaunchShow } from './LaunchShow'
import { FlistoPlan } from './FlistoPlan'
import { useSpotlight } from '../useSpotlight'
import { BoltIcon, CheckCircleIcon, ShieldIcon, SparklesIcon } from './Icons'
import './FlistoLaunch.css'
import { rehearsalValue } from '../rehearsal'

// New Year's night, in the visitor's own time zone
const LAUNCH_AT = new Date(2027, 0, 1, 0, 0, 0).getTime()

// Rehearsals and video takes, without moving the real launch:
//   /launching=21:00  ends today at 9 PM
//   /launching=20s    ends 20 seconds after the page loads
function getLaunchTime() {
  const value = rehearsalValue(window.location.pathname)
  const seconds = value.match(/^(\d+)s$/)
  if (seconds) return Date.now() + Number(seconds[1]) * 1000
  const clock = value.match(/^([01]?\d|2[0-3]):([0-5]\d)$/)
  if (clock) return new Date().setHours(Number(clock[1]), Number(clock[2]), 0, 0)
  return LAUNCH_AT
}

// Offered only once the countdown has ended
const DOWNLOAD_URL =
  'https://github.com/nisar-ahmad-khan/flisto-releases/releases/latest/download/Flisto-Setup.exe'

const SLOGAN = [
  { word: 'Secure', icon: ShieldIcon },
  { word: 'Fast', icon: BoltIcon },
  { word: 'Reliable', icon: CheckCircleIcon },
]

const FEATURES = [
  {
    title: 'List items and vehicles',
    text: 'Publish Marketplace listings, save them as drafts, and choose the cover photo for each product.',
  },
  {
    title: 'Manage many accounts',
    text: 'Organise accounts into groups and include or exclude them from each run.',
  },
  {
    title: 'Keep listings fresh',
    text: 'Schedule publishing, renew or relist products, and retry the ones that failed.',
  },
  {
    title: 'Watch account health',
    text: 'Check sign-in and Marketplace access, review messages and read the last check log.',
  },
]

function useCountdown() {
  const [launchAt] = useState(getLaunchTime)
  const [now, setNow] = useState(() => Date.now())
  // the launch show is only for people who watch the countdown end
  const [startedEarly] = useState(() => Date.now() < launchAt)

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 200)
    return () => clearInterval(id)
  }, [])

  const left = Math.max(0, Math.ceil((launchAt - now) / 1000))
  return {
    left,
    startedEarly,
    done: left === 0,
    units: [
      ['Days', Math.floor(left / 86400)],
      ['Hours', Math.floor(left / 3600) % 24],
      ['Minutes', Math.floor(left / 60) % 60],
      ['Seconds', left % 60],
    ],
  }
}

export function FlistoLaunch({ children }) {
  const { left, startedEarly, done, units } = useCountdown()
  const [showClosed, setShowClosed] = useState(false)
  const closeShow = useCallback(() => setShowClosed(true), [])
  const showLaunch = startedEarly && left <= 10 && !showClosed
  const [burst, setBurst] = useState(0)
  const cardProps = useSpotlight(FEATURES.length)

  return (
    <>
    <section className="fl-section" aria-labelledby="flisto-title">
      {showLaunch && <LaunchShow secondsLeft={left} downloadUrl={DOWNLOAD_URL} onClose={closeShow} />}
      <div className="container">
        <div className="fl-hero">
          <Celebration burst={burst} />

          <div className="fl-copy">
            <span className="fl-badge">
              <SparklesIcon size={14} />
              {done ? 'Now available' : 'Big announcement · Launching New Year’s Night'}
            </span>
            <h1 id="flisto-title" className="fl-name">
              Flisto<span>.</span>
            </h1>
            <p className="fl-tagline">Facebook Marketplace listing automation, made simple.</p>

            <ul className="fl-slogan">
              {SLOGAN.map(({ word, icon: Icon }, i) => (
                <li key={word} style={{ '--i': i }}>
                  <Icon size={16} /> {word}
                </li>
              ))}
            </ul>

            {done ? (
              <p className="fl-live">🎆 Happy New Year! Flisto is here.</p>
            ) : (
              <div className="fl-countdown" role="timer" aria-label="Time until launch">
                {units.map(([label, value]) => (
                  <div key={label} className="fl-unit">
                    <strong key={value}>{String(value).padStart(2, '0')}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="fl-actions">
              {done ? (
                <a href={DOWNLOAD_URL} className="rv-btn rv-btn-orange rv-btn-lg">
                  Download for Windows
                </a>
              ) : (
                <button type="button" className="rv-btn rv-btn-orange rv-btn-lg" disabled>
                  Coming soon
                </button>
              )}
              <button type="button" className="rv-btn rv-btn-glass rv-btn-lg" onClick={() => setBurst((n) => n + 1)}>
                🎉 Celebrate with us
              </button>
            </div>
          </div>

          <div className="fl-stage" aria-hidden="true">
            <div className="fl-halo" />
            <div className="fl-box">
              <div className="fl-face fl-front">
                <img src={flistoIcon} alt="" />
                <strong>Flisto</strong>
                <span>Marketplace Listing Automation</span>
                <em>Secure · Fast · Reliable</em>
              </div>
              <div className="fl-face fl-spine">
                <span>Flisto</span>
              </div>
              <div className="fl-face fl-top" />
            </div>
            <div className="fl-shadow" />
          </div>
        </div>

        {done && <FlistoPlan />}

        <div className="fl-features">
          {FEATURES.map((feature, i) => (
            <article key={feature.title} {...cardProps(i, 'fl-feature')}>
              <span className="fl-feature-num">0{i + 1}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
      {!done && children}
    </>
  )
}

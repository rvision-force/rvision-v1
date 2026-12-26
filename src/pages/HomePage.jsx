import { useEffect, useRef } from 'react'
import { useApp } from '../AppContext'
import { PILLARS } from '../config/content'
import { ArrowRightIcon, CheckCircleIcon, GiftIcon, SparklesIcon } from '../components/Icons'
import { HeroOrbit } from '../components/HeroOrbit'
import { useSpotlight } from '../useSpotlight'

export default function HomePage() {
  const { openGiveawayForm, recentTicket } = useApp()
  const processRef = useRef(null)
  const pillarProps = useSpotlight(PILLARS.length)

  useEffect(() => {
    const el = processRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          io.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <>
        <section className="rv-hero">
          <div className="rv-hero-grid-bg" aria-hidden="true" />
          <div className="container rv-hero-inner">
            <div className="rv-hero-content">
              <button
                type="button"
                className="rv-eyebrow-pill"
                onClick={openGiveawayForm}
              >
                <span className="rv-pill-tag">GIVEAWAY LIVE</span>
                <span>Facebook Account Giveaway — Click for Free Entry</span>
                <ArrowRightIcon size={14} />
              </button>

              <h1>
                Automate Your Tasks.{' '}
                <span className="rv-text-gradient">Build &amp; Scale</span> With
                Smart I.T. Solutions.
              </h1>

              <p className="rv-hero-lead">
                <strong>Rvision</strong> is a technology startup crafting
                intelligent task-automation tools, custom web development,
                software engineering, and end-to-end online I.T. solutions so you
                can build faster and grow effortlessly.
              </p>

              <div className="rv-hero-ctas">
                <button
                  type="button"
                  className="rv-btn rv-btn-orange rv-btn-lg"
                  onClick={openGiveawayForm}
                >
                  <GiftIcon size={18} />
                  Facebook Account Giveaway
                </button>
                <a href="/automation-suite" className="rv-btn rv-btn-outline rv-btn-lg">
                  <SparklesIcon size={17} />
                  Explore Rvision Automation Suite
                </a>
              </div>

              {recentTicket && (
                <div className="rv-entry-status-pill">
                  <CheckCircleIcon size={16} />
                  <span>
                    Entered Giveaway ({recentTicket.ticketId}) •{' '}
                    <button
                      type="button"
                      className="rv-link-btn"
                      onClick={openGiveawayForm}
                    >
                      View / Update
                    </button>
                  </span>
                </div>
              )}

              <div className="rv-hero-trust">
                <div>
                  <strong>Automation</strong>
                  <span>Task &amp; Workflow Bots</span>
                </div>
                <div className="rv-trust-divider" />
                <div>
                  <strong>Development</strong>
                  <span>Web &amp; Custom Software</span>
                </div>
                <div className="rv-trust-divider" />
                <div>
                  <strong>I.T. Support</strong>
                  <span>Online Business Solutions</span>
                </div>
              </div>
            </div>

            {/* Hero Right Visual Panel */}
            <div className="rv-hero-visual">
              <HeroOrbit />
            </div>
          </div>
        </section>
        <section id="process" ref={processRef} className="rv-section rv-process">
          <div className="container">
            <div className="rv-section-head">
              <span className="rv-section-eyebrow">OUR PHILOSOPHY</span>
              <h2>
                Build <span className="rv-dot">•</span>{' '}
                <span className="rv-text-gradient">Automate</span>{' '}
                <span className="rv-dot">•</span> Grow
              </h2>
              <p>
                Every Rvision engagement follows the three core pillars from our
                identity — delivering speed today and scalability tomorrow.
              </p>
            </div>

            <div className="rv-pillars-grid">
              {PILLARS.map((pillar, i) => (
                <div
                  key={pillar.title}
                  {...pillarProps(i, 'rv-pillar-card')}
                  style={{ '--i': i }}
                >
                  <span className={`rv-pillar-num rv-pillar-${pillar.color}`}>
                    {pillar.step}
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rv-cta-band">
          <div className="container rv-cta-band-inner">
            <div>
              <h2>Don’t Miss the Facebook Account Giveaway</h2>
              <p>
                Need automation or I.T. solutions — or here for our active
                giveaway? Claim your spot in under 30 seconds.
              </p>
            </div>
            <div className="rv-cta-band-actions">
              <button
                type="button"
                className="rv-btn rv-btn-orange rv-btn-lg"
                onClick={openGiveawayForm}
              >
                <GiftIcon size={18} />
                Facebook Account Giveaway
              </button>
            </div>
          </div>
        </section>
    </>
  )
}

import { useEffect, useRef } from 'react'
import { useApp } from '../AppContext'
import { PILLARS } from '../config/content'
import rvisionCover from '../assets/rvision-cover.jpg'
import { ArrowRightIcon, BoltIcon, CheckCircleIcon, CodeIcon, GiftIcon, GoogleFormIcon, SparklesIcon } from '../components/Icons'

export default function HomePage() {
  const { openGiveawayForm, recentTicket } = useApp()
  const processRef = useRef(null)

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
              <div className="rv-console-card">
                <div className="rv-console-top">
                  <div className="rv-console-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="rv-console-tag">rvision-engine.sys</span>
                  <span className="rv-status-online">ACTIVE</span>
                </div>

                <div className="rv-hero-cover-wrap">
                  <img
                    src={rvisionCover}
                    alt="Rvision — Build • Automate • Grow Cover"
                    className="rv-hero-cover"
                  />
                </div>

                <div className="rv-pipeline-list">
                  <div className="rv-pipeline-item">
                    <span className="rv-pipe-icon rv-pipe-blue">
                      <BoltIcon size={16} />
                    </span>
                    <div className="rv-pipe-text">
                      <strong>Workflow Automation Bot</strong>
                      <span>Auto-syncing leads, forms &amp; reports</span>
                    </div>
                    <span className="rv-pipe-badge">Running</span>
                  </div>

                  <div className="rv-pipeline-item">
                    <span className="rv-pipe-icon rv-pipe-navy">
                      <CodeIcon size={16} />
                    </span>
                    <div className="rv-pipe-text">
                      <strong>Web &amp; Software Suite</strong>
                      <span>Custom portals, APIs &amp; dashboards</span>
                    </div>
                    <span className="rv-pipe-badge">Deployed</span>
                  </div>
                </div>

                {/* Embedded Giveaway Card inside Hero Console */}
                <div className="rv-hero-giveaway-box">
                  <div className="rv-giveaway-box-head">
                    <span className="rv-giveaway-live-badge">
                      <span className="rv-live-dot" /> ACTIVE GIVEAWAY
                    </span>
                    <span className="rv-gform-chip">
                      <GoogleFormIcon size={13} /> Google Form
                    </span>
                  </div>
                  <h3>Facebook Account Giveaway</h3>
                  <p>
                    Click <strong>FB Account </strong> to open the form and submit
                    your Name, Email &amp; WhatsApp number.
                  </p>
                  <button
                    type="button"
                    className="rv-btn rv-btn-orange rv-btn-full"
                    onClick={openGiveawayForm}
                  >
                    <GiftIcon size={17} />
                    Free Entry — Enter Now
                  </button>
                </div>
              </div>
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
                  className="rv-pillar-card"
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

import { useApp } from '../AppContext'
import { PILLARS } from '../config/content'
import { GiftIcon } from '../components/Icons'

export default function ProcessPage() {
  const { openGiveawayForm } = useApp()
  return (
    <>
        <section id="process" className="rv-section">
          <div className="container">
            <div className="rv-section-head">
              <span className="rv-section-eyebrow">OUR PHILOSOPHY</span>
              <h2>Build • Automate • Grow</h2>
              <p>
                Every Rvision engagement follows the three core pillars from our
                identity — delivering speed today and scalability tomorrow.
              </p>
            </div>

            <div className="rv-pillars-grid">
              {PILLARS.map((pillar) => (
                <div key={pillar.title} className="rv-pillar-card">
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

import { useApp } from '../AppContext'
import { useSpotlight } from '../useSpotlight'
import { SOLUTIONS } from '../config/content'
import { CheckCircleIcon, GiftIcon } from '../components/Icons'

export default function SolutionsPage() {
  const { openGiveawayForm } = useApp()
  const cardProps = useSpotlight(SOLUTIONS.length)
  return (
    <>
        <section id="solutions" className="rv-section">
          <div className="container">
            <div className="rv-section-head">
              <span className="rv-section-eyebrow">WHAT WE DO</span>
              <h2>Online Solutions Built for Modern Teams</h2>
              <p>
                Whether you want to automate tedious workflows or launch a
                custom web and software product, Rvision delivers clean,
                scalable engineering.
              </p>
            </div>

            <div className="rv-solutions-grid">
              {SOLUTIONS.map((item, i) => {
                const Icon = item.icon
                return (
                  <article key={item.title} {...cardProps(i, 'rv-solution-card')}>
                    <div className="rv-solution-top">
                      <span className={`rv-icon-box rv-icon-${item.accent}`}>
                        <Icon size={22} />
                      </span>
                      <span className="rv-solution-tag">{item.tag}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <ul className="rv-solution-bullets">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>
                          <CheckCircleIcon size={15} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                )
              })}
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

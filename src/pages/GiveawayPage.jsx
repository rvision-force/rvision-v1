import { useApp } from '../AppContext'
import rvisionMark from '../assets/rvision-mark.jpg'
import { CheckCircleIcon, GiftIcon, WhatsAppIcon } from '../components/Icons'

export default function GiveawayPage() {
  const { openGiveawayForm } = useApp()
  return (
    <>
        <section id="giveaway" className="rv-giveaway-section">
          <div className="container">
            <div className="rv-giveaway-banner">
              <div className="rv-giveaway-glow-blue" aria-hidden="true" />
              <div className="rv-giveaway-glow-orange" aria-hidden="true" />

              <div className="rv-giveaway-left">
                <div className="rv-giveaway-pill">
                  <GiftIcon size={15} />
                  <span>OFFICIAL RVISION PLATFORM GIVEAWAY</span>
                </div>
                <h2>Facebook Account Giveaway Is Live</h2>
                <p>
                  To celebrate our growing community of builders and businesses,
                  Rvision is hosting an exclusive{' '}
                  <strong>Facebook Account Giveaway</strong>. Entry is 100% free
                  and takes less than 30 seconds.
                </p>

                <div className="rv-giveaway-steps">
                  <div className="rv-gv-step">
                    <span>1</span>
                    <div>
                      <strong>Click “Free Entry”</strong>
                      <p>Opens the giveaway Google Form right in front of you.</p>
                    </div>
                  </div>
                  <div className="rv-gv-step">
                    <span>2</span>
                    <div>
                      <strong>Add Your Details</strong>
                      <p>Enter your Full Name, Email, and WhatsApp Number.</p>
                    </div>
                  </div>
                  <div className="rv-gv-step">
                    <span>3</span>
                    <div>
                      <strong>Get Verified &amp; Win</strong>
                      <p>Winner receives direct notification via WhatsApp &amp; Email.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rv-giveaway-right">
                <div className="rv-entry-card">
                  <div className="rv-entry-card-header">
                    <img
                      src={rvisionMark}
                      alt="Rvision"
                      className="rv-entry-card-mark"
                    />
                    <div>
                      <span className="rv-entry-card-label">
                        Instant Google Form Entry
                      </span>
                      <strong>100% Free Participation</strong>
                    </div>
                  </div>

                  <ul className="rv-entry-requirements">
                    <li>
                      <CheckCircleIcon size={17} />
                      <span>Full Name</span>
                    </li>
                    <li>
                      <CheckCircleIcon size={17} />
                      <span>Email Address</span>
                    </li>
                    <li>
                      <WhatsAppIcon size={17} />
                      <span>Active WhatsApp Number</span>
                    </li>
                  </ul>

                  <button
                    type="button"
                    className="rv-btn rv-btn-orange rv-btn-lg rv-btn-full"
                    onClick={openGiveawayForm}
                  >
                    <GiftIcon size={18} />
                   Facebook Account Giveaway
                  </button>

                  <span className="rv-entry-footnote">
                    Opens immediately on screen • No purchase required
                  </span>
                </div>
              </div>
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

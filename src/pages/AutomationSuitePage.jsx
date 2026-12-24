import { useState } from 'react'
import { useApp } from '../AppContext'
import rvisionMark from '../assets/rvision-mark.jpg'
import { AI_CARE_CAPABILITIES, AI_CARE_FEATURE_MATRIX, AI_CARE_MODULES, AI_CARE_PLANS } from '../config/aiCare'
import { ArrowRightIcon, CheckCircleIcon, LayersIcon, ShieldIcon, SparklesIcon, WhatsAppIcon } from '../components/Icons'

export default function AutomationSuitePage() {
  const { openEarlyAccess } = useApp()
  const [activeCareModuleId, setActiveCareModuleId] = useState(AI_CARE_MODULES[0].id)
  const activeCareModule = AI_CARE_MODULES.find((m) => m.id === activeCareModuleId) || AI_CARE_MODULES[0]
  return (
    <>
        <section id="ai-care" className="rv-care-section">
          <div className="rv-care-bg-glow" aria-hidden="true" />
          <div className="container rv-care-inner rv-care-blurred" aria-hidden="true" inert>
            <div className="rv-care-header">
              <div className="rv-care-badge-row">
                <span className="rv-care-premium-pill">
                  <SparklesIcon size={14} />
                  FLAGSHIP PRODUCT • CURRENTLY IN BUILD
                </span>
                <span className="rv-care-subpill">
                  Automatic Listing · Publishing · Pages · Groups
                </span>
              </div>
              <h2>
                Rvision <span className="rv-care-accent">Automation Tool</span> —
                Automatic Listing &amp; Facebook Suite
              </h2>
              <p>
                Built for teams that want effortless{' '}
                <strong>Automatic Facebook Marketplace Listing</strong> and
                multi-account automation. Unify post publishing, Groups posting,
                Excel/Google Sheets imports, AI-generated content, and Page
                management in one premium control hub.
              </p>
              <div className="rv-care-hero-actions">
                <button
                  type="button"
                  className="rv-btn rv-btn-orange rv-btn-lg"
                  onClick={() =>
                    openEarlyAccess('All 3 Modules — Rvision Automation Suite Pro')
                  }
                >
                  <SparklesIcon size={18} />
                  Claim 50% Early Bird Discount
                </button>
                <button type="button" className="rv-btn rv-btn-glass rv-btn-lg" onClick={() => document.getElementById('ai-care-plans')?.scrollIntoView({ behavior: 'smooth' })}>
                  View Modular Plans
                  <ArrowRightIcon size={17} />
                </button>
              </div>
            </div>

            {/* Interactive 3-Module Workspace Explorer */}
            <div className="rv-care-explorer">
              <div className="rv-care-tabs" role="tablist" aria-label="Automation Tool Modules">
                {AI_CARE_MODULES.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={activeCareModule.id === mod.id}
                    className={`rv-care-tab ${
                      activeCareModule.id === mod.id ? 'is-active' : ''
                    }`}
                    onClick={() => setActiveCareModuleId(mod.id)}
                  >
                    <LayersIcon size={16} />
                    <span>{mod.label}</span>
                  </button>
                ))}
              </div>

              <div key={activeCareModule.id} className="rv-care-module-panel" role="tabpanel">
                <div className="rv-care-module-copy">
                  <span className="rv-care-module-badge">
                    {activeCareModule.badge}
                  </span>
                  <h3>{activeCareModule.title}</h3>
                  <p>{activeCareModule.description}</p>
                  <ul className="rv-care-checklist">
                    {activeCareModule.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircleIcon size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rv-care-hub-preview">
                  <div className="rv-hub-top">
                    <div className="rv-hub-brand">
                      <img src={rvisionMark} alt="" />
                      <span>{activeCareModule.previewTitle}</span>
                    </div>
                    <span className="rv-hub-live">AI ASSIST ON</span>
                  </div>
                  <div className="rv-hub-rows">
                    {activeCareModule.previewItems.map((row) => (
                      <div key={row.label} className="rv-hub-row">
                        <span className="rv-hub-row-label">{row.label}</span>
                        <span className="rv-hub-row-status">{row.status}</span>
                      </div>
                    ))}
                  </div>
                  <div className="rv-hub-footer">
                    <span>AES-256 Encrypted Workspace</span>
                    <button
                      type="button"
                      className="rv-hub-cta-link"
                      onClick={() =>
                        openEarlyAccess('All 3 Modules — Rvision Automation Suite Pro')
                      }
                    >
                      Book Walkthrough →
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 6 Core Day-to-Day Capabilities */}
            <div className="rv-care-cap-grid">
              {AI_CARE_CAPABILITIES.map((cap, index) => (
                <div key={cap.title} className="rv-care-cap-card">
                  <span className="rv-care-cap-num">0{index + 1}</span>
                  <h4>{cap.title}</h4>
                  <p>{cap.description}</p>
                </div>
              ))}
            </div>

            {/* Automatic Listing Spotlight & Full Feature Support Matrix */}
            <div className="rv-care-matrix-grid">
              <div className="rv-auto-listing-card">
                <span className="rv-care-module-badge">
                  CORE HIGHLIGHT • AUTOMATIC LISTING
                </span>
                <h3>Automated Facebook Marketplace Listings</h3>
                <p>
                  Skip manual listing forms. Load product titles, prices,
                  descriptions, and media straight from{' '}
                  <strong>Excel or Google Sheets</strong>, enhance copy with{' '}
                  <strong>AI-generated content</strong>, and publish
                  automatically across <strong>multiple Facebook accounts</strong>{' '}
                  on your schedule.
                </p>
                <ul className="rv-care-checklist">
                  <li>
                    <CheckCircleIcon size={16} />
                    <span>Bulk Marketplace listings from Excel / Google Sheets</span>
                  </li>
                  <li>
                    <CheckCircleIcon size={16} />
                    <span>Smart scheduling &amp; multi-account rotation</span>
                  </li>
                  <li>
                    <CheckCircleIcon size={16} />
                    <span>AI-written titles, descriptions &amp; buyer replies</span>
                  </li>
                </ul>
                <button
                  type="button"
                  className="rv-btn rv-btn-orange"
                  onClick={() =>
                    openEarlyAccess('All 3 Modules — Rvision Automation Suite Pro')
                  }
                >
                  <SparklesIcon size={17} />
                  Get Automatic Listing Access
                </button>
              </div>

              <div
                className="rv-feature-matrix-card"
                role="region"
                aria-label="Rvision Automation Suite Supported Features"
              >
                <div className="rv-matrix-head">
                  <span>Feature</span>
                  <span>Supported</span>
                </div>
                <div className="rv-matrix-body">
                  {AI_CARE_FEATURE_MATRIX.map((row) => (
                    <div
                      key={row.feature}
                      className={`rv-matrix-row ${
                        row.featured ? 'is-featured-row' : ''
                      }`}
                    >
                      <div className="rv-matrix-feature">
                        <span>{row.feature}</span>
                        {row.tag && (
                          <span className="rv-matrix-tag">{row.tag}</span>
                        )}
                      </div>
                      <span className="rv-supported-pill">{row.supported}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modular Premium Plans */}
            <div id="ai-care-plans" className="rv-care-plans-wrap">
              <div className="rv-care-plans-head">
                <span>MODULAR LICENSING</span>
                <h3>Choose the Modules Your Team Needs</h3>
                <p>
                  Start with one module or unlock the full Rvision Automation Suite Pro
                  workspace with 1-on-1 onboarding and dedicated support.
                </p>
              </div>

              <div className="rv-care-plans-grid">
                {AI_CARE_PLANS.map((plan) => (
                  <article
                    key={plan.id}
                    className={`rv-care-plan-card ${
                      plan.featured ? 'is-featured' : ''
                    }`}
                  >
                    {plan.badge && (
                      <span className="rv-plan-ribbon">{plan.badge}</span>
                    )}
                    <div className="rv-plan-tier">{plan.tier}</div>
                    <h4>{plan.name}</h4>
                    <p className="rv-plan-sub">{plan.subtitle}</p>
                    <div className="rv-plan-price">
                      <strong>{plan.priceLabel}</strong>
                      <span>{plan.periodLabel}</span>
                    </div>
                    <ul className="rv-plan-features">
                      {plan.features.map((feat) => (
                        <li key={feat}>
                          <CheckCircleIcon size={15} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className={`rv-btn rv-btn-full ${
                        plan.featured ? 'rv-btn-orange' : 'rv-btn-glass'
                      }`}
                      onClick={() =>
                        openEarlyAccess(`${plan.tier} — ${plan.name}`)
                      }
                    >
                      Ask About {plan.tier}
                      <ArrowRightIcon size={16} />
                    </button>
                  </article>
                ))}
              </div>

              <div className="rv-care-trust-bar">
                <div>
                  <ShieldIcon size={18} />
                  <span>AES-256 Workspace Encryption</span>
                </div>
                <div>
                  <SparklesIcon size={18} />
                  <span>1-on-1 Onboarding Walkthroughs</span>
                </div>
                <div>
                  <WhatsAppIcon size={18} />
                  <span>Dedicated Setup &amp; Support Group</span>
                </div>
              </div>
            </div>
          </div>

          {/* Blurred Section Overlay */}
          <div className="rv-care-overlay">
            <div className="rv-care-overlay-sticky">
              <div className="rv-care-coming-card">
                <div className="rv-care-coming-glow" aria-hidden="true" />
                <span className="rv-care-coming-badge">
                  <span className="rv-care-coming-dot" aria-hidden="true" />
                  <SparklesIcon size={14} />
                  RVISION Thing • IN THE WORKS
                </span>
                <h2 className="rv-care-coming-title">
                  Building Something{' '}
                  <span className="rv-care-accent rv-care-shimmer">Amazing</span>{' '}
                  for You Guys.
                </h2>
                <p className="rv-care-coming-sub">
                  Our next-generation automation suite is currently under active
                  development. Stay tuned for launch updates and early access.
                </p>
                <div className="rv-care-coming-loader" aria-hidden="true">
                  <span className="rv-care-coming-bar" />
                </div>
                <div className="rv-care-coming-actions">
                  <button
                    type="button"
                    className="rv-btn rv-btn-orange rv-btn-lg"
                    onClick={() =>
                      openEarlyAccess('All 3 Modules — Rvision Automation Suite Pro')
                    }
                  >
                    <SparklesIcon size={18} />
                    Notify Me &amp; Request Early Access
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
    </>
  )
}

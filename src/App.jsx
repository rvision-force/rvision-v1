import { useState } from 'react'
import rvisionCover from './assets/rvision-cover.jpg'
import rvisionLogo from './assets/rvision-logo.png'
import rvisionLogoDark from './assets/rvision-logo-dark.jpg'
import rvisionMark from './assets/rvision-mark.jpg'
import { EarlyAccessModal } from './components/EarlyAccessModal'
import { GiveawayModal } from './components/GiveawayModal'
import {
  ArrowRightIcon,
  BoltIcon,
  CheckCircleIcon,
  CloseIcon,
  CodeIcon,
  CpuIcon,
  GiftIcon,
  GoogleFormIcon,
  LayersIcon,
  MenuIcon,
  ShieldIcon,
  SparklesIcon,
  WhatsAppIcon,
} from './components/Icons'
import {
  AI_CARE_CAPABILITIES,
  AI_CARE_FEATURE_MATRIX,
  AI_CARE_MODULES,
  AI_CARE_PLANS,
} from './config/aiCare'
import './App.css'

const AUTOMATION_WORKFLOWS = [
  {
    id: 'task-bots',
    label: 'Task & Browser Bots',
    badge: 'AUTO-RUNNER',
    title: 'Eliminate Repetitive Daily Workflows',
    description:
      'Custom desktop and browser automation tools that log in, extract structured data, fill forms, and trigger alerts automatically — saving teams 15+ hours every week.',
    metrics: [
      { label: 'Execution Speed', value: '12x Faster' },
      { label: 'Manual Errors', value: '0%' },
    ],
    steps: [
      'Trigger on schedule or webhook',
      'Process spreadsheets, portals & web forms',
      'Send instant WhatsApp / Email report',
    ],
  },
  {
    id: 'lead-sync',
    label: 'Lead & WhatsApp Sync',
    badge: 'REAL-TIME SYNC',
    title: 'Connect Forms, CRMs & WhatsApp Instantly',
    description:
      'Route incoming leads from Google Forms, landing pages, and social campaigns straight into your database and WhatsApp team alerts in under a second.',
    metrics: [
      { label: 'Sync Latency', value: '< 800ms' },
      { label: 'Lead Capture', value: '100%' },
    ],
    steps: [
      'Capture verified Name, Email & WhatsApp',
      'Validate & enrich entry automatically',
      'Update Google Sheets & notify team',
    ],
  },
  {
    id: 'ops-pipeline',
    label: 'Custom IT Pipelines',
    badge: 'CLOUD OPS',
    title: 'Tailored API & Software Automation',
    description:
      'From automated invoicing and inventory sync to scheduled cloud backups, Rvision engineers resilient scripts and microservices built around your exact operations.',
    metrics: [
      { label: 'Uptime SLA', value: '99.9%' },
      { label: 'Hours Saved', value: '60+ / mo' },
    ],
    steps: [
      'Audit manual bottlenecks in your stack',
      'Build & deploy custom automation API',
      'Monitor logs with automated retries',
    ],
  },
]

const SOLUTIONS = [
  {
    icon: BoltIcon,
    accent: 'orange',
    tag: 'Core Specialty',
    title: 'Task Automation Tools',
    description:
      'Smart scripts, workflow bots, and custom productivity software that automate repetitive clicks, reporting, and multi-app tasks.',
    bullets: ['Browser & desktop bots', 'Google Sheets & Form pipelines', 'WhatsApp & Email alerts'],
  },
  {
    icon: CodeIcon,
    accent: 'blue',
    tag: 'Modern Stack',
    title: 'Web Development',
    description:
      'High-speed startup websites, SaaS dashboards, and conversion-focused web applications engineered with clean modern frameworks.',
    bullets: ['React & Next.js apps', 'Responsive UI/UX design', 'SEO & speed optimization'],
  },
  {
    icon: CpuIcon,
    accent: 'navy',
    tag: 'End-to-End',
    title: 'Software Development',
    description:
      'Custom software tailored to your business logic — from internal operations portals to scalable backend APIs and desktop utilities.',
    bullets: ['Custom APIs & integrations', 'Database architecture', 'Cross-platform tools'],
  },
  {
    icon: ShieldIcon,
    accent: 'orange',
    tag: 'Reliable Support',
    title: 'I.T. Solutions & Consulting',
    description:
      'Complete online technology setup, cloud deployment, performance tuning, and dependable technical support so your business never stalls.',
    bullets: ['Cloud hosting & CI/CD', 'Security & backups', 'Dedicated tech advisory'],
  },
]

const PILLARS = [
  {
    step: '01',
    title: 'BUILD',
    color: 'blue',
    description:
      'We architect fast websites, custom software, and reliable digital platforms tailored to your goals.',
  },
  {
    step: '02',
    title: 'AUTOMATE',
    color: 'orange',
    description:
      'We turn repetitive manual tasks into self-running tools that save time, cut costs, and eliminate human error.',
  },
  {
    step: '03',
    title: 'GROW',
    color: 'navy',
    description:
      'With scalable I.T. systems and streamlined operations, your business scales effortlessly without adding busywork.',
  },
]

function App() {
  const [isGiveawayOpen, setIsGiveawayOpen] = useState(false)
  const [isEarlyAccessOpen, setIsEarlyAccessOpen] = useState(false)
  const [selectedPlanName, setSelectedPlanName] = useState(
    'All 3 Modules — Rvision Automation Suite Pro'
  )
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeWorkflowId, setActiveWorkflowId] = useState(AUTOMATION_WORKFLOWS[0].id)
  const [activeCareModuleId, setActiveCareModuleId] = useState(
    AI_CARE_MODULES[0].id
  )
  const [recentTicket, setRecentTicket] = useState(() => {
    try {
      const saved = localStorage.getItem('rvision_fb_giveaway_entry')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  const activeWorkflow =
    AUTOMATION_WORKFLOWS.find((w) => w.id === activeWorkflowId) ||
    AUTOMATION_WORKFLOWS[0]

  const activeCareModule =
    AI_CARE_MODULES.find((m) => m.id === activeCareModuleId) ||
    AI_CARE_MODULES[0]

  const openGiveawayForm = () => {
    setIsGiveawayOpen(true)
  }

  const openEarlyAccess = (planLabel) => {
    if (planLabel) setSelectedPlanName(planLabel)
    setIsEarlyAccessOpen(true)
  }

  return (
    <div className="rv-app">
      {/* Live Giveaway Announcement Strip */}
      <div className="rv-top-strip">
        <div className="container rv-top-strip-inner">
          <div className="rv-strip-message">
            <span className="rv-live-dot" aria-hidden="true" />
            <span>
              <strong>LIVE GIVEAWAY:</strong> Rvision Facebook Account Giveaway is
              now open!
            </span>
          </div>
          <button
            type="button"
            className="rv-strip-cta"
            onClick={openGiveawayForm}
          >
            FB Account Giveaway <ArrowRightIcon size={14} />
          </button>
        </div>
      </div>

      {/* Header / Navbar */}
      <header className="rv-header">
        <div className="container rv-header-inner">
          <a href="#top" className="rv-brand" aria-label="Rvision Home">
            <img
              src={rvisionLogo}
              alt="Rvision — Build • Automate • Grow"
              className="rv-brand-logo "
            />
          </a>

          <nav className="rv-nav" aria-label="Primary Navigation">
            <a href="#ai-care">Automation Tool</a>
            <a href="#solutions">Solutions</a>
            <a href="#automation">Automation Tools</a>
            <a href="#giveaway">Giveaway</a>
            <a href="#process">How We Work</a>
          </nav>

          <div className="rv-header-actions">
            <button
              type="button"
              className="rv-btn rv-btn-orange"
              onClick={openGiveawayForm}
            >
              <GiftIcon size={16} />
             
            </button>
            <button
              type="button"
              className="rv-mobile-toggle"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            >
              {isMobileMenuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <nav className="rv-mobile-nav container" aria-label="Mobile Navigation">
            <a href="#ai-care" onClick={() => setIsMobileMenuOpen(false)}>
              Automation Tool (Flagship)
            </a>
            <a href="#solutions" onClick={() => setIsMobileMenuOpen(false)}>
              Solutions
            </a>
            <a href="#automation" onClick={() => setIsMobileMenuOpen(false)}>
              Automation Tools
            </a>
            <a href="#giveaway" onClick={() => setIsMobileMenuOpen(false)}>
              Giveaway
            </a>
            <a href="#process" onClick={() => setIsMobileMenuOpen(false)}>
              How We Work
            </a>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero Section */}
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
                <a href="#ai-care" className="rv-btn rv-btn-outline rv-btn-lg">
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

        {/* Dedicated Facebook Account Giveaway Spotlight */}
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

        {/* Rvision AI Care — Premium Flagship Product Section */}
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
                <a href="#ai-care-plans" className="rv-btn rv-btn-glass rv-btn-lg">
                  View Modular Plans
                  <ArrowRightIcon size={17} />
                </a>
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

              <div className="rv-care-module-panel" role="tabpanel">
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

        {/* Solutions Grid */}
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
              {SOLUTIONS.map((item) => {
                const Icon = item.icon
                return (
                  <article key={item.title} className="rv-solution-card">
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

        {/* Interactive Automation Showcase */}
        <section id="automation" className="rv-section rv-section-tinted">
          <div className="container">
            <div className="rv-section-head">
              <span className="rv-section-eyebrow">AUTOMATION STUDIO</span>
              <h2>Tools That Automate Your Daily Tasks</h2>
              <p>
                Explore how Rvision replaces manual copy-pasting and repetitive
                operations with reliable, automated workflows.
              </p>
            </div>

            <div className="rv-automation-tabs" role="tablist">
              {AUTOMATION_WORKFLOWS.map((wf) => (
                <button
                  key={wf.id}
                  type="button"
                  role="tab"
                  aria-selected={activeWorkflow.id === wf.id}
                  className={`rv-tab-btn ${
                    activeWorkflow.id === wf.id ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveWorkflowId(wf.id)}
                >
                  {wf.label}
                </button>
              ))}
            </div>

            <div className="rv-automation-panel" role="tabpanel">
              <div className="rv-auto-info">
                <span className="rv-auto-badge">{activeWorkflow.badge}</span>
                <h3>{activeWorkflow.title}</h3>
                <p>{activeWorkflow.description}</p>

                <div className="rv-auto-metrics">
                  {activeWorkflow.metrics.map((metric) => (
                    <div key={metric.label} className="rv-metric-box">
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rv-auto-steps-card">
                <div className="rv-auto-steps-title">Automated Flow</div>
                <div className="rv-auto-flow">
                  {activeWorkflow.steps.map((step, idx) => (
                    <div key={step} className="rv-flow-node">
                      <span className="rv-flow-num">0{idx + 1}</span>
                      <span className="rv-flow-text">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Build • Automate • Grow Process */}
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

        {/* Final Call to Action */}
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
      </main>

      {/* Footer */}
      <footer className="rv-footer">
        <div className="container rv-footer-inner">
          <div className="rv-footer-brand">
            <a href="#top" className="rv-footer-logo-link" aria-label="Rvision Home">
              <img
                src={rvisionLogoDark}
                alt="Rvision — Build • Automate • Grow"
                className="rv-footer-logo"
              />
            </a>
            <p>
              Startup technology partner for task automation tools, web
              development, custom software, and online I.T. solutions.
            </p>
          </div>

          <div className="rv-footer-links">
            <div>
              <h4>Solutions</h4>
              <a href="#solutions">Task Automation Tools</a>
              <a href="#solutions">Web Development</a>
              <a href="#solutions">Software Development</a>
              <a href="#solutions">I.T. Consulting</a>
            </div>
            <div>
              <h4>Platform</h4>
              <a href="#ai-care">Rvision Automation Suite</a>
              <a href="#automation">Automation Studio</a>
              <a href="#giveaway">Facebook Giveaway</a>
              <a href="#process">Build • Automate • Grow</a>
              <button
                type="button"
                className="rv-footer-link-btn"
                onClick={openGiveawayForm}
              >
                Free Entry Form
              </button>
            </div>
          </div>
        </div>

        <div className="container rv-footer-bottom">
          <span>© {new Date().getFullYear()} Rvision. All rights reserved.</span>
          <span>BUILD • AUTOMATE • GROW</span>
        </div>
      </footer>

      {/* Front-of-screen Giveaway Google Form Modal */}
      <GiveawayModal
        isOpen={isGiveawayOpen}
        onClose={() => setIsGiveawayOpen(false)}
        onEntrySuccess={(entry) => setRecentTicket(entry)}
      />

      {/* Rvision AI Care Early Access & Demo Request Modal */}
      <EarlyAccessModal
        isOpen={isEarlyAccessOpen}
        selectedPlan={selectedPlanName}
        onClose={() => setIsEarlyAccessOpen(false)}
      />
    </div>
  )
}

export default App

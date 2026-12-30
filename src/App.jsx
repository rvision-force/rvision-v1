import { useEffect, useState } from 'react'
import rvisionLogo from './assets/rvision-logo.png'
import rvisionLogoDark from './assets/rvision-logo-dark.jpg'
import { AppContext } from './AppContext'
import { REHEARSAL_PATH } from './rehearsal'
import { useScrollReveal } from './useScrollReveal'
import { scrollToTop, useSmoothScroll } from './smoothScroll'
import { EarlyAccessModal } from './components/EarlyAccessModal'
import { GiveawayModal } from './components/GiveawayModal'
import { ArrowRightIcon, CloseIcon, GiftIcon, MenuIcon } from './components/Icons'
import HomePage from './pages/HomePage'
import GiveawayPage from './pages/GiveawayPage'
import AutomationSuitePage from './pages/AutomationSuitePage'
import SolutionsPage from './pages/SolutionsPage'
import AutomationStudioPage from './pages/AutomationStudioPage'
import './App.css'
import './motion.css'
import './mobile.css'

const ROUTES = {
  '/': HomePage,
  '/automation-suite': AutomationSuitePage,
  '/solutions': SolutionsPage,
  '/automation-tools': AutomationStudioPage,
  '/giveaway': GiveawayPage,
}

const NAV_LINKS = [
  ['/automation-suite', 'Automation Suite'],
  ['/solutions', 'Solutions'],
  ['/automation-tools', 'Automation Tools'],
  ['/giveaway', 'Giveaway'],
]

const getPath = () => {
  const p = window.location.pathname.replace(/\/+$/, '') || '/'
  // rehearsal links show the page the product is on
  if (REHEARSAL_PATH.test(p)) return '/automation-suite'
  return ROUTES[p] ? p : '/'
}

function App() {
  const [path, setPath] = useState(getPath)
  const [isGiveawayOpen, setIsGiveawayOpen] = useState(false)
  const [isEarlyAccessOpen, setIsEarlyAccessOpen] = useState(false)
  const [selectedPlanName, setSelectedPlanName] = useState(
    'All 3 Modules — Rvision Automation Suite Pro'
  )
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [recentTicket, setRecentTicket] = useState(() => {
    try {
      const saved = localStorage.getItem('rvision_fb_giveaway_entry')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    const onPop = () => {
      setPath(getPath())
      scrollToTop()
    }
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest('a')
      if (!a || a.target || a.origin !== window.location.origin) return
      if (!ROUTES[a.pathname.replace(/\/+$/, '') || '/']) return
      e.preventDefault()
      if (a.pathname !== window.location.pathname) window.history.pushState({}, '', a.pathname)
      onPop()
    }
    window.addEventListener('popstate', onPop)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('popstate', onPop)
      document.removeEventListener('click', onClick)
    }
  }, [])

  const openGiveawayForm = () => setIsGiveawayOpen(true)
  const openEarlyAccess = (planLabel) => {
    if (planLabel) setSelectedPlanName(planLabel)
    setIsEarlyAccessOpen(true)
  }

  useScrollReveal(path)
  useSmoothScroll(isGiveawayOpen || isEarlyAccessOpen)

  const Page = ROUTES[path]

  return (
    <AppContext.Provider value={{ openGiveawayForm, openEarlyAccess, recentTicket }}>
    <div className="rv-app">
    
      {/* Live Giveaway Announcement Strip */}
      <div className="rv-top-strip">
        <div className="container rv-top-strip-inner">
          <div className="rv-strip-message">
            <span className="rv-live-dot" aria-hidden="true" />
            <span>
              <strong>LIVE GIVEAWAY<span className="rv-strip-colon">:</span></strong> Rvision Facebook Account Giveaway is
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
          <a href="/" className="rv-brand" aria-label="Rvision Home">
            <img
              src={rvisionLogo}
              alt="Rvision — Build • Automate • Grow"
              className="rv-brand-logo "
            />
          </a>

          <nav className="rv-nav" aria-label="Primary Navigation">
            {NAV_LINKS.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className={path === href ? 'is-active' : ''}
              >
                {label}
              </a>
            ))}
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
            <a href="/automation-suite" onClick={() => setIsMobileMenuOpen(false)}>
              Automation Suite
            </a>
            <a href="/solutions" onClick={() => setIsMobileMenuOpen(false)}>
              Solutions
            </a>
            <a href="/automation-tools" onClick={() => setIsMobileMenuOpen(false)}>
              Automation Tools
            </a>
            <a href="/giveaway" onClick={() => setIsMobileMenuOpen(false)}>
              Giveaway
            </a>
          </nav>
        )}
      </header>

      <main id="top" key={path} className="rv-page">
        <Page />
      </main>

      {/* Footer */}
      <footer className="rv-footer">
        <div className="container rv-footer-inner">
          <div className="rv-footer-brand">
            <a href="/" className="rv-footer-logo-link" aria-label="Rvision Home">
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
              <a href="/solutions">Task Automation Tools</a>
              <a href="/solutions">Web Development</a>
              <a href="/solutions">Software Development</a>
              <a href="/solutions">I.T. Consulting</a>
            </div>
            <div>
              <h4>Platform</h4>
              <a href="/automation-suite">Rvision Automation Suite</a>
              <a href="/automation-tools">Automation Studio</a>
              <a href="/giveaway">Facebook Giveaway</a>
              <a href="/">Build • Automate • Grow</a>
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
    </AppContext.Provider>
  )
}

export default App

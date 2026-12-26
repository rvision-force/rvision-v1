import { useEffect, useRef, useState } from 'react'
import rvisionMark from '../assets/rvision-mark.jpg'
import { GIVEAWAY_CONFIG } from '../config/giveaway'
import {
  CheckCircleIcon,
  CloseIcon,
  ExternalLinkIcon,
  GiftIcon,
  GoogleFormIcon,
} from './Icons'

const STORAGE_KEY = 'rvision_fb_giveaway_entry'

function generateTicketId() {
  const random = Math.floor(100000 + Math.random() * 900000)
  return `RV-FB-${random}`
}

export function GiveawayModal({ isOpen, onClose, onEntrySuccess }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submittedEntry, setSubmittedEntry] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  const nameInputRef = useRef(null)
  const modalCardRef = useRef(null)

  useEffect(() => {
    if (modalCardRef.current) {
      modalCardRef.current.scrollTop = 0
    }
  }, [submittedEntry, isOpen])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus()
    }, 60)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
      window.clearTimeout(timer)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const hasLiveGoogleEmbed = Boolean(GIVEAWAY_CONFIG.googleFormEmbedUrl?.trim())

  const validate = () => {
    const nextErrors = {}
    const cleanName = name.trim()
    const cleanEmail = email.trim()
    const cleanWhatsapp = whatsapp.trim()

    if (cleanName.length < 2) {
      nextErrors.name = 'Please enter your full name.'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    const digitsOnly = cleanWhatsapp.replace(/\D/g, '')
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.whatsapp =
        'Please enter a valid WhatsApp number (with country code, e.g. +92 300 1234567).'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    setSubmitting(true)

    try {
      if (GIVEAWAY_CONFIG.googleFormPostUrl?.trim()) {
        const formData = new FormData()
        formData.append(GIVEAWAY_CONFIG.entryIds.name, name.trim())
        formData.append(GIVEAWAY_CONFIG.entryIds.email, email.trim())
        formData.append(GIVEAWAY_CONFIG.entryIds.whatsapp, whatsapp.trim())

        await fetch(GIVEAWAY_CONFIG.googleFormPostUrl, {
          method: 'POST',
          mode: 'no-cors',
          body: formData,
        })
      }

      const entryRecord = {
        ticketId: generateTicketId(),
        name: name.trim(),
        email: email.trim(),
        whatsapp: whatsapp.trim(),
        submittedAt: new Date().toISOString(),
      }

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entryRecord))
      } catch {
        // Ignore storage quota issues
      }

      setSubmittedEntry(entryRecord)
      onEntrySuccess?.(entryRecord)
    } finally {
      setSubmitting(false)
    }
  }

  const handleReset = () => {
    setSubmittedEntry(null)
    setName('')
    setEmail('')
    setWhatsapp('')
    setErrors({})
  }

  return (
    <div
      className="rv-modal-backdrop"
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="giveaway-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div ref={modalCardRef} className="rv-modal-card">
        <div className="rv-modal-accent-bar" />

        <div className="rv-modal-header">
          <div className="rv-modal-brand">
            <img
              src={rvisionMark}
              alt="Rvision"
              className="rv-modal-logo"
            />
            <div>
              <span className="rv-modal-eyebrow">
                <GoogleFormIcon size={14} />
                Google Form • {GIVEAWAY_CONFIG.badge}
              </span>
              <h2 id="giveaway-modal-title" className="rv-modal-title">
                {GIVEAWAY_CONFIG.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            className="rv-modal-close"
            onClick={onClose}
            aria-label="Close giveaway form"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        {hasLiveGoogleEmbed ? (
          <div className="rv-modal-iframe-wrap">
            <iframe
              src={GIVEAWAY_CONFIG.googleFormEmbedUrl}
              title="Rvision Facebook Account Giveaway Google Form"
              className="rv-modal-iframe"
              frameBorder="0"
              marginHeight="0"
              marginWidth="0"
            >
              Loading Google Form…
            </iframe>
            {GIVEAWAY_CONFIG.googleFormDirectUrl && (
              <div className="rv-modal-iframe-footer">
                <span>Having trouble viewing the embedded form?</span>
                <a
                  href={GIVEAWAY_CONFIG.googleFormDirectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rv-link-inline"
                >
                  Open directly in Google Forms <ExternalLinkIcon size={14} />
                </a>
              </div>
            )}
          </div>
        ) : submittedEntry ? (
          <div className="rv-modal-success">
            <div className="rv-success-badge">
              <CheckCircleIcon size={34} />
            </div>
            <h3>Your Free Entry is Confirmed!</h3>
            <p className="rv-success-copy">
              Thank you, <strong>{submittedEntry.name}</strong>. Your entry for the
              <strong> Rvision Facebook Account Giveaway</strong> has been recorded.
            </p>

            <div className="rv-ticket-box">
              <div className="rv-ticket-row">
                <span>Entry Ticket ID</span>
                <code>{submittedEntry.ticketId}</code>
              </div>
              <div className="rv-ticket-row">
                <span>Email</span>
                <strong>{submittedEntry.email}</strong>
              </div>
              <div className="rv-ticket-row">
                <span>WhatsApp</span>
                <strong>{submittedEntry.whatsapp}</strong>
              </div>
            </div>

            <p className="rv-success-note">
              Winners are notified directly via WhatsApp and Email. Keep your WhatsApp
              active!
            </p>

            <div className="rv-success-actions">
              <button
                type="button"
                className="rv-btn rv-btn-primary"
                onClick={onClose}
              >
                Back to Rvision
              </button>
              <button
                type="button"
                className="rv-btn rv-btn-ghost"
                onClick={handleReset}
              >
                Submit Another Entry
              </button>
            </div>
          </div>
        ) : (
          <form className="rv-gform-body" onSubmit={handleSubmit} noValidate>
            <div className="rv-gform-intro">
              <p>{GIVEAWAY_CONFIG.subtitle}</p>
              <span className="rv-gform-required-note">* Indicates required question</span>
            </div>

            <div className="rv-gform-field">
              <label htmlFor="gv-name">
                Full Name <span className="rv-req">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="gv-name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (errors.name) setErrors((prev) => ({ ...prev, name: '' }))
                }}
                aria-invalid={Boolean(errors.name)}
                required
              />
              {errors.name && <span className="rv-field-error">{errors.name}</span>}
            </div>

            <div className="rv-gform-field">
              <label htmlFor="gv-email">
                Email Address <span className="rv-req">*</span>
              </label>
              <input
                id="gv-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (errors.email) setErrors((prev) => ({ ...prev, email: '' }))
                }}
                aria-invalid={Boolean(errors.email)}
                required
              />
              {errors.email && <span className="rv-field-error">{errors.email}</span>}
            </div>

            <div className="rv-gform-field">
              <label htmlFor="gv-whatsapp">
                WhatsApp Number <span className="rv-req">*</span>
              </label>
              <input
                id="gv-whatsapp"
                type="tel"
                placeholder="+92 300 1234567"
                value={whatsapp}
                onChange={(e) => {
                  setWhatsapp(e.target.value)
                  if (errors.whatsapp)
                    setErrors((prev) => ({ ...prev, whatsapp: '' }))
                }}
                aria-invalid={Boolean(errors.whatsapp)}
                required
              />
              <span className="rv-field-hint">
                Include country code so we can reach you if you win.
              </span>
              {errors.whatsapp && (
                <span className="rv-field-error">{errors.whatsapp}</span>
              )}
            </div>

            <div className="rv-gform-footer">
              <button
                type="submit"
                className="rv-btn rv-btn-orange rv-btn-lg rv-btn-full"
                disabled={submitting}
              >
                <GiftIcon size={18} />
                {submitting ? 'Submitting Entry…' : 'Submit Free Entry'}
              </button>
              {GIVEAWAY_CONFIG.googleFormDirectUrl && (
                <a
                  href={GIVEAWAY_CONFIG.googleFormDirectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rv-link-inline rv-link-center"
                >
                  Prefer opening in Google Forms? Open here <ExternalLinkIcon size={14} />
                </a>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

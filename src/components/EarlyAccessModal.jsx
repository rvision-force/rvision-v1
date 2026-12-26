import { useEffect, useRef, useState } from 'react'
import rvisionMark from '../assets/rvision-mark.jpg'
import { CheckCircleIcon, CloseIcon, SparklesIcon } from './Icons'

const DEMO_STORAGE_KEY = 'rvision_aicare_early_access'

export function EarlyAccessModal({ isOpen, selectedPlan, onClose }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [customPlan, setCustomPlan] = useState(null)
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const plan = customPlan ?? selectedPlan ?? 'All 3 Modules — Rvision Automation Suite Pro'

  const nameRef = useRef(null)
  const cardRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    if (cardRef.current) cardRef.current.scrollTop = 0

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    const t = window.setTimeout(() => nameRef.current?.focus(), 60)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      window.clearTimeout(t)
    }
  }, [isOpen, onClose, submitted])

  if (!isOpen) return null

  const validate = () => {
    const next = {}
    if (name.trim().length < 2) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    const digits = whatsapp.replace(/\D/g, '')
    if (digits.length < 7 || digits.length > 15) {
      next.whatsapp = 'Please enter a valid WhatsApp number with country code.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const record = {
      refId: `RV-AC-${Math.floor(10000 + Math.random() * 90000)}`,
      name: name.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      plan,
      notes: notes.trim(),
      discountEligible: true,
      discountPercent: 50,
      createdAt: new Date().toISOString(),
    }

    try {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(record))
    } catch {
      // Ignore storage errors
    }

    setSubmitted(record)
  }

  const handleClose = () => {
    setSubmitted(null)
    setCustomPlan(null)
    setErrors({})
    onClose()
  }

  return (
    <div
      className="rv-modal-backdrop"
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="early-access-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose()
      }}
    >
      <div ref={cardRef} className="rv-modal-card">
        <div className="rv-modal-accent-bar" />

        <div className="rv-modal-header">
          <div className="rv-modal-brand">
            <img src={rvisionMark} alt="Rvision" className="rv-modal-logo" />
            <div>
              <span className="rv-modal-eyebrow">
                <SparklesIcon size={14} />
                Rvision Automation Suite • Early Bird Offer
              </span>
              <h2 id="early-access-title" className="rv-modal-title">
                Claim 50% Early Bird Discount
              </h2>
            </div>
          </div>

          <button
            type="button"
            className="rv-modal-close"
            onClick={handleClose}
            aria-label="Close early access modal"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        {submitted ? (
          <div className="rv-modal-success">
            <div className="rv-success-badge">
              <CheckCircleIcon size={34} />
            </div>
            <h3>Early Access Request Received!</h3>
            <p className="rv-success-copy">
              Thank you, <strong>{submitted.name}</strong>. A <strong>50% Early Bird
              discount</strong> has been reserved for your walkthrough request:
              <strong> {submitted.plan}</strong>.
            </p>
            <div className="rv-ticket-box">
              <div className="rv-ticket-row">
                <span>Early Bird Benefit</span>
                <strong>50% Discount</strong>
              </div>
              <div className="rv-ticket-row">
                <span>Reference ID</span>
                <code>{submitted.refId}</code>
              </div>
              <div className="rv-ticket-row">
                <span>Selected Suite</span>
                <strong>{submitted.plan}</strong>
              </div>
              <div className="rv-ticket-row">
                <span>WhatsApp</span>
                <strong>{submitted.whatsapp}</strong>
              </div>
            </div>
            <button
              type="button"
              className="rv-btn rv-btn-primary"
              onClick={handleClose}
            >
              Back to Rvision
            </button>
          </div>
        ) : (
          <form className="rv-gform-body" onSubmit={handleSubmit} noValidate>
            <div className="rv-gform-intro">
              <p>
                Rvision Automation Suite is currently in active build. Fill this early-bird
                form to reserve a <strong>50% discount</strong> and request a 1-on-1
                demo for your team.
              </p>
            </div>

            <div className="rv-gform-field">
              <label htmlFor="ac-plan">Selected Modules / Plan</label>
              <select
                id="ac-plan"
                className="rv-select-input"
                value={plan}
                onChange={(e) => setCustomPlan(e.target.value)}
              >
                <option value="1 Module — Core Focus">1 Module — Core Focus</option>
                <option value="2 Modules — Growth Pair">2 Modules — Growth Pair</option>
                <option value="All 3 Modules — Rvision Automation Suite Pro">
                  All 3 Modules — Rvision Automation Suite Pro (Recommended)
                </option>
              </select>
            </div>

            <div className="rv-gform-field">
              <label htmlFor="ac-name">
                Full Name <span className="rv-req">*</span>
              </label>
              <input
                ref={nameRef}
                id="ac-name"
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (errors.name) setErrors((p) => ({ ...p, name: '' }))
                }}
              />
              {errors.name && <span className="rv-field-error">{errors.name}</span>}
            </div>

            <div className="rv-gform-field">
              <label htmlFor="ac-email">
                Email Address <span className="rv-req">*</span>
              </label>
              <input
                id="ac-email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (errors.email) setErrors((p) => ({ ...p, email: '' }))
                }}
              />
              {errors.email && <span className="rv-field-error">{errors.email}</span>}
            </div>

            <div className="rv-gform-field">
              <label htmlFor="ac-whatsapp">
                WhatsApp Number <span className="rv-req">*</span>
              </label>
              <input
                id="ac-whatsapp"
                type="tel"
                placeholder="+92 300 1234567"
                value={whatsapp}
                onChange={(e) => {
                  setWhatsapp(e.target.value)
                  if (errors.whatsapp) setErrors((p) => ({ ...p, whatsapp: '' }))
                }}
              />
              {errors.whatsapp && (
                <span className="rv-field-error">{errors.whatsapp}</span>
              )}
            </div>

            <div className="rv-gform-field">
              <label htmlFor="ac-notes">Workflow Notes (Optional)</label>
              <input
                id="ac-notes"
                type="text"
                placeholder="e.g. Managing 10 Pages and 5 Groups"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button type="submit" className="rv-btn rv-btn-primary rv-btn-lg rv-btn-full">
              <SparklesIcon size={17} />
              Claim My 50% Early Bird Discount
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

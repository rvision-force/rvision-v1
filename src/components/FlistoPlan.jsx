import { useState } from 'react'
import { APPLY_LINK, OFFER_LIMIT, STANDARD_PLAN, SUPPORT_NUMBER, whatsAppLink } from '../config/flisto'
import { CheckCircleIcon, SparklesIcon, WhatsAppIcon } from './Icons'

const INCLUDED = [
  'Item and vehicle Marketplace listings',
  'Multiple accounts and account groups',
  'Scheduling, renewing and relisting',
  'Account health checks',
  'WhatsApp assistance',
  '2 free Facebook accounts',
  'Access to all Facebook Marketplace solutions',
]

export function FlistoPlan() {
  const [copied, setCopied] = useState(false)

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_NUMBER)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard blocked: the number stays visible on the button next to it
    }
  }

  return (
    <div className="fl-offer">
      <article className="fl-plan">
        <span className="fl-off">{STANDARD_PLAN.discount}</span>
        <span className="fl-plan-tag">
          <SparklesIcon size={14} /> Subscription plan
        </span>
        <h2>{STANDARD_PLAN.name}</h2>
        <p className="fl-price">
          <strong>{STANDARD_PLAN.pkr}</strong>
          <span>/ {STANDARD_PLAN.period}</span>
        </p>
        <p className="fl-usd">
          About {STANDARD_PLAN.usd} USD / {STANDARD_PLAN.period}
        </p>
        <ul>
          {INCLUDED.map((item) => (
            <li key={item}>
              <CheckCircleIcon size={16} /> {item}
            </li>
          ))}
        </ul>
        <p className="fl-alert" role="note">
          ⚠️ Limited to the first {OFFER_LIMIT} people only
        </p>
        <a
          className="rv-btn rv-btn-orange rv-btn-lg rv-btn-full"
          href={APPLY_LINK}
          target="_blank"
          rel="noreferrer"
        >
          Apply for subscription
        </a>
      </article>

      <aside className="fl-help">
        <span className="fl-help-tag">Need assistance?</span>
        <p>Message us on WhatsApp for any help: setup, your license, payments or a run that isn’t working.</p>
        <div className="fl-help-actions">
          <a
            className="rv-btn fl-whatsapp"
            href={whatsAppLink('Hi, I need help with Flisto.')}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon size={18} /> WhatsApp {SUPPORT_NUMBER}
          </a>
          <button type="button" className="rv-btn rv-btn-outline" onClick={copyNumber}>
            {copied ? 'Copied ✓' : 'Copy number'}
          </button>
        </div>
      </aside>
    </div>
  )
}

import { useState } from 'react'
import { FREE_TRIAL, STANDARD_PLAN, SUPPORT_NUMBER, whatsAppLink } from '../config/flisto'
import { CheckCircleIcon, SparklesIcon, WhatsAppIcon } from './Icons'

const INCLUDED = [
  'Item and vehicle Marketplace listings',
  'Multiple accounts and account groups',
  'Scheduling, renewing and relisting',
  'Account health checks',
  'WhatsApp assistance',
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
        <span className="fl-plan-tag">
          <SparklesIcon size={14} /> Subscription plan
        </span>
        <h2>{STANDARD_PLAN.name}</h2>
        <p className="fl-trial">
          🎁 Free {FREE_TRIAL.days}-day trial for the first {FREE_TRIAL.customers} customers
        </p>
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
        <a
          className="rv-btn rv-btn-orange rv-btn-lg rv-btn-full"
          href={whatsAppLink(`Hi, I want to claim the free ${FREE_TRIAL.days}-day Flisto trial.`)}
          target="_blank"
          rel="noreferrer"
        >
          Claim free trial on WhatsApp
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

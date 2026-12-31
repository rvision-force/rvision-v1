// Announced once Flisto launches
export const STANDARD_PLAN = {
  name: 'Standard',
  pkr: 'PKR 300',
  // about 278 PKR to the dollar
  usd: '$1.08',
  period: 'month',
}

export const SUPPORT_NUMBER = '+1 672 206 0186'

export const whatsAppLink = (message) =>
  `https://wa.me/${SUPPORT_NUMBER.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`

export const APPLY_LINK = whatsAppLink('Hi, I want to apply for the Flisto subscription.')

// Announced once Flisto launches
export const STANDARD_PLAN = {
  name: 'Standard',
  pkr: 'PKR 2,000',
  // about 278 PKR to the dollar
  usd: '$7.20',
  period: 'month',
}

export const SUPPORT_NUMBER = '+1 672 206 0186'

export const whatsAppLink = (message) =>
  `https://wa.me/${SUPPORT_NUMBER.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`

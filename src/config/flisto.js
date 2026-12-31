// Announced once Flisto launches
export const STANDARD_PLAN = {
  name: 'Standard',
  pkr: 'PKR 1,500',
  // about 278 PKR to the dollar
  usd: '$5.40',
  period: 'month',
}

// Claimed over WhatsApp: the site does not count how many are taken
export const FREE_TRIAL = { days: 7, customers: 10 }

export const SUPPORT_NUMBER = '+1 672 206 0186'

export const whatsAppLink = (message) =>
  `https://wa.me/${SUPPORT_NUMBER.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`

/**
 * Rvision Facebook Account Giveaway — Google Form Configuration
 *
 * To embed your live Google Form directly inside the Free Entry modal:
 * 1. Open your Google Form -> Send -> Embed HTML (<>) -> copy the `src` URL
 *    (ends with `?embedded=true`).
 * 2. Paste it into `googleFormEmbedUrl` below.
 *
 * Alternatively, keep `googleFormEmbedUrl` empty to use the built-in
 * Rvision-themed Google Form modal (which asks for Name, Email, and WhatsApp Number)
 * and optionally post responses straight to your Google Form backend via `googleFormPostUrl`.
 */
export const GIVEAWAY_CONFIG = {
  title: 'Facebook Account Giveaway',
  badge: 'FREE ENTRY • ACTIVE NOW',
  subtitle:
    'Enter your Name, Email, and WhatsApp Number below for a verified free entry into Rvision’s Facebook Account Giveaway.',
  googleFormEmbedUrl: '',
  googleFormDirectUrl: '',
  googleFormPostUrl: '',
  entryIds: {
    name: 'entry.000000001',
    email: 'entry.000000002',
    whatsapp: 'entry.000000003',
  },
}

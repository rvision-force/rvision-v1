export const AI_CARE_MODULES = [
  {
    id: 'publishing',
    label: 'Publishing & Automatic Listing',
    badge: 'MODULE 01 • AUTO-LISTING & PUBLISHER',
    title: 'Automatic Marketplace Listings & Post Publishing',
    description:
      'Automate Facebook Marketplace listings and scheduled post publishing across multiple accounts in one unified workspace. Import product & post batches from Excel or Google Sheets and let AI generate titles, descriptions, and replies before publishing.',
    highlights: [
      'Automatic Facebook Marketplace listings across multiple accounts',
      'Automatic post publishing & scheduled publishing queues',
      'Facebook Groups posting & per-account content assignment',
      'Excel / Google Sheets bulk import + AI-generated content',
    ],
    previewTitle: 'Rvision Hub • Auto-Listing Queue',
    previewItems: [
      { label: 'Marketplace Auto-Listings (Batch #14)', status: 'Auto-Listed' },
      { label: 'AI-Generated Titles & Captions', status: 'Ready for Review' },
      { label: 'Excel / Google Sheets Import', status: 'Synced (24 rows)' },
    ],
  },
  {
    id: 'pages',
    label: 'Pages',
    badge: 'MODULE 02 • PAGE OPS',
    title: 'Manage Every Facebook Page From One Hub',
    description:
      'Bring Page setup, publishing, moderation, and role management together. Search and filter all Pages your team oversees, schedule Reels and Stories, and track engagement history without switching tabs.',
    highlights: [
      'Search, filter & organize unlimited managed Pages',
      'Edit Page details & oversee administrator roles',
      'Schedule posts, Reels, Stories & livestream workflows',
      'Track comments, engagement & full Page activity logs',
    ],
    previewTitle: 'Rvision Hub • Pages Console',
    previewItems: [
      { label: 'Page Roles & Access Audit', status: 'Verified' },
      { label: 'Reels & Stories Calendar', status: '12 Queued' },
      { label: 'Comment Moderation Stream', status: 'Auto-Filtered' },
    ],
  },
  {
    id: 'groups',
    label: 'Groups',
    badge: 'MODULE 03 • COMMUNITY ENGINE',
    title: 'Moderate & Grow Facebook Communities Effortlessly',
    description:
      'Discover high-relevance Groups by keyword, organize your active communities, review member requests and pending posts, and keep community engagement healthy with scheduled content and automated welcomes.',
    highlights: [
      'Discover & organize target Facebook Groups by keyword',
      'Review member requests & approve pending posts fast',
      'Plan recurring Group content & engagement schedules',
      'Welcome new members & monitor community activity',
    ],
    previewTitle: 'Rvision Hub • Groups Moderator',
    previewItems: [
      { label: 'Pending Member Requests', status: '18 Screened' },
      { label: 'Scheduled Community Posts', status: 'Active Daily' },
      { label: 'New Member Welcome Flow', status: 'Enabled' },
    ],
  },
]

export const AI_CARE_CAPABILITIES = [
  {
    title: 'Organize Accounts',
    description:
      'Keep profiles, Pages, and Groups your team manages structured in one clean workspace.',
  },
  {
    title: 'Schedule Content',
    description:
      'Choose exactly what publishes, where it goes, and when each workflow runs automatically.',
  },
  {
    title: 'Manage Pages',
    description:
      'Control Page info, roles, scheduled posts, comments, and full activity history in one place.',
  },
  {
    title: 'Moderate Groups',
    description:
      'Review member requests, approve pending posts, and maintain consistent community activity.',
  },
  {
    title: 'Draft With AI',
    description:
      'Generate post copy, campaign visuals, and reply drafts with AI—then review before publishing.',
  },
  {
    title: 'Track Results in Hub',
    description:
      'Monitor finished jobs, logs, and errors in real time from the Rvision Hub control center.',
  },
]

export const AI_CARE_FEATURE_MATRIX = [
  {
    feature: 'Facebook Marketplace listings',
    tag: 'AUTOMATIC LISTING',
    supported: 'Yes',
    featured: true,
  },
  {
    feature: 'Automatic post publishing',
    supported: 'Yes',
  },
  {
    feature: 'Multiple Facebook accounts',
    supported: 'Yes',
  },
  {
    feature: 'Facebook Groups posting',
    supported: 'Yes',
  },
  {
    feature: 'Excel/Google Sheets import',
    supported: 'Yes',
  },
  {
    feature: 'Scheduled publishing',
    supported: 'Yes',
  },
  {
    feature: 'AI-generated content',
    supported: 'Yes',
  },
  {
    feature: 'Facebook Pages management',
    supported: 'Yes',
  },
]

export const AI_CARE_PLANS = [
  {
    id: 'single-module',
    tier: '1 Module',
    name: 'Core Focus',
    subtitle: 'Pick the single workflow your team relies on most.',
    priceLabel: 'Modular License',
    periodLabel: 'Flexible 3 / 6 / 12-month plans',
    featured: false,
    features: [
      'Choose any 1 module (Publishing, Pages, or Groups)',
      'Full Rvision Hub task & log tracking',
      'AI copy & reply drafting tools',
      'Guided onboarding & setup support',
    ],
  },
  {
    id: 'dual-module',
    tier: '2 Modules',
    name: 'Growth Pair',
    subtitle: 'Combine two core modules for coordinated social operations.',
    priceLabel: 'Bundle Savings',
    periodLabel: 'Flexible 3 / 6 / 12-month plans',
    featured: false,
    features: [
      'Pair any 2 modules for your team workflow',
      'Unified Excel & Google Sheets content sync',
      'Automated scheduling & error alerts',
      'Priority onboarding & workflow setup',
    ],
  },
  {
    id: 'full-suite',
    tier: 'All 3 Modules',
    name: 'Rvision Automation Suite Pro',
    subtitle: 'Complete Facebook automation suite: Publishing, Pages & Groups.',
    priceLabel: 'Flagship Suite',
    periodLabel: 'Early-access founder pricing available',
    featured: true,
    badge: 'MOST POPULAR • PREMIUM',
    features: [
      'Publishing, Pages & Groups unlocked together',
      'Full Rvision Hub + AI drafting & batch scheduling',
      'Encrypted multi-account workspace architecture',
      '1-on-1 setup walkthrough & dedicated support',
    ],
  },
]

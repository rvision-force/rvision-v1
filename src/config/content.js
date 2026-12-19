import { BoltIcon, CodeIcon, CpuIcon, ShieldIcon } from '../components/Icons'

export const AUTOMATION_WORKFLOWS = [
  {
    id: 'task-bots',
    label: 'Task & Browser Bots',
    badge: 'AUTO-RUNNER',
    title: 'Eliminate Repetitive Daily Workflows',
    description:
      'Custom desktop and browser automation tools that log in, extract structured data, fill forms, and trigger alerts automatically — saving teams 15+ hours every week.',
    metrics: [
      { label: 'Execution Speed', value: '12x Faster' },
      { label: 'Manual Errors', value: '0%' },
    ],
    steps: [
      'Trigger on schedule or webhook',
      'Process spreadsheets, portals & web forms',
      'Send instant WhatsApp / Email report',
    ],
  },
  {
    id: 'lead-sync',
    label: 'Lead & WhatsApp Sync',
    badge: 'REAL-TIME SYNC',
    title: 'Connect Forms, CRMs & WhatsApp Instantly',
    description:
      'Route incoming leads from Google Forms, landing pages, and social campaigns straight into your database and WhatsApp team alerts in under a second.',
    metrics: [
      { label: 'Sync Latency', value: '< 800ms' },
      { label: 'Lead Capture', value: '100%' },
    ],
    steps: [
      'Capture verified Name, Email & WhatsApp',
      'Validate & enrich entry automatically',
      'Update Google Sheets & notify team',
    ],
  },
  {
    id: 'ops-pipeline',
    label: 'Custom IT Pipelines',
    badge: 'CLOUD OPS',
    title: 'Tailored API & Software Automation',
    description:
      'From automated invoicing and inventory sync to scheduled cloud backups, Rvision engineers resilient scripts and microservices built around your exact operations.',
    metrics: [
      { label: 'Uptime SLA', value: '99.9%' },
      { label: 'Hours Saved', value: '60+ / mo' },
    ],
    steps: [
      'Audit manual bottlenecks in your stack',
      'Build & deploy custom automation API',
      'Monitor logs with automated retries',
    ],
  },
]

export const SOLUTIONS = [
  {
    icon: BoltIcon,
    accent: 'orange',
    tag: 'Core Specialty',
    title: 'Task Automation Tools',
    description:
      'Smart scripts, workflow bots, and custom productivity software that automate repetitive clicks, reporting, and multi-app tasks.',
    bullets: ['Browser & desktop bots', 'Google Sheets & Form pipelines', 'WhatsApp & Email alerts'],
  },
  {
    icon: CodeIcon,
    accent: 'blue',
    tag: 'Modern Stack',
    title: 'Web Development',
    description:
      'High-speed startup websites, SaaS dashboards, and conversion-focused web applications engineered with clean modern frameworks.',
    bullets: ['React & Next.js apps', 'Responsive UI/UX design', 'SEO & speed optimization'],
  },
  {
    icon: CpuIcon,
    accent: 'navy',
    tag: 'End-to-End',
    title: 'Software Development',
    description:
      'Custom software tailored to your business logic — from internal operations portals to scalable backend APIs and desktop utilities.',
    bullets: ['Custom APIs & integrations', 'Database architecture', 'Cross-platform tools'],
  },
  {
    icon: ShieldIcon,
    accent: 'orange',
    tag: 'Reliable Support',
    title: 'I.T. Solutions & Consulting',
    description:
      'Complete online technology setup, cloud deployment, performance tuning, and dependable technical support so your business never stalls.',
    bullets: ['Cloud hosting & CI/CD', 'Security & backups', 'Dedicated tech advisory'],
  },
]

export const PILLARS = [
  {
    step: '01',
    title: 'BUILD',
    color: 'blue',
    description:
      'We architect fast websites, custom software, and reliable digital platforms tailored to your goals.',
  },
  {
    step: '02',
    title: 'AUTOMATE',
    color: 'orange',
    description:
      'We turn repetitive manual tasks into self-running tools that save time, cut costs, and eliminate human error.',
  },
  {
    step: '03',
    title: 'GROW',
    color: 'navy',
    description:
      'With scalable I.T. systems and streamlined operations, your business scales effortlessly without adding busywork.',
  },
]

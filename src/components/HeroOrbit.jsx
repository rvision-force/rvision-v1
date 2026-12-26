import rvisionMark from '../assets/rvision-mark.jpg'
import { useSpotlight } from '../useSpotlight'

const STEPS = [
  { tag: '01 / PLAN', title: 'Understand the Business', text: 'Map your workflows, goals and delivery milestones.' },
  { tag: '02 / BUILD', title: 'Develop the Solution', text: 'Design and build apps and tools around your users.' },
  { tag: '03 / AUTOMATE', title: 'Connect and Automate', text: 'Link forms, sheets, APIs and WhatsApp alerts.' },
  { tag: '04 / GROW', title: 'Support and Evolve', text: 'Monitor, refine and scale as your needs grow.' },
]

export function HeroOrbit() {
  const cardProps = useSpotlight(STEPS.length)

  return (
    <div className="orbit">
      <svg className="orbit-ring" viewBox="0 0 300 300" aria-hidden="true">
        <circle className="orbit-track" cx="150" cy="150" r="140" />
        <circle className="orbit-arc" cx="150" cy="150" r="140" />
      </svg>
      <div className="orbit-core">
        <img src={rvisionMark} alt="Rvision" />
      </div>
      {STEPS.map((step, i) => (
        <article key={step.tag} {...cardProps(i, `orbit-card orbit-card-${i + 1}`)}>
          <span className="orbit-tag">{step.tag}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </article>
      ))}
    </div>
  )
}

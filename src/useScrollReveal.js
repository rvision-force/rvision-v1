import { useLayoutEffect } from 'react'

// Blocks that rise into view; siblings in the same group enter one after another.
const SELECTORS = [
  '.rv-section:not(.rv-process) .rv-section-head',
  '.rv-solution-card',
  '.rv-automation-tabs',
  '.rv-automation-panel',
  '.rv-giveaway-pill',
  '.rv-giveaway-left > h2',
  '.rv-giveaway-left > p',
  '.rv-gv-step',
  '.rv-entry-card',
  '.rv-cta-band-inner > *',
  '.fl-feature',
].join(',')

export function useScrollReveal(path) {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const items = [...document.querySelectorAll(SELECTORS)]
    const animations = []

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, order) => {
            const el = entry.target
            observer.unobserve(el)
            el.style.opacity = ''
            // `translate` leaves the elements' own hover `transform` untouched
            animations.push(
              el.animate(
                [
                  { opacity: 0, translate: '0 28px' },
                  { opacity: 1, translate: '0 0' },
                ],
                {
                  duration: 650,
                  delay: order * 110,
                  easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
                  fill: 'backwards',
                }
              )
            )
          })
      },
      { threshold: 0.12 }
    )

    items.forEach((el) => {
      el.style.opacity = '0'
      observer.observe(el)
    })

    return () => {
      observer.disconnect()
      animations.forEach((animation) => animation.cancel())
      items.forEach((el) => (el.style.opacity = ''))
    }
  }, [path])
}

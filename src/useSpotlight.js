import { useEffect, useState } from 'react'

export const SPOTLIGHT_MS = 2600

// Moves a highlight from card to card. Pointing at a card holds it there.
export function useSpotlight(count) {
  const [active, setActive] = useState(0)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    if (held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setActive((i) => (i + 1) % count), SPOTLIGHT_MS)
    return () => clearInterval(id)
  }, [count, held])

  const cardProps = (index, className) => ({
    className: `${className} spot-card${index === active ? ' is-active' : ''}`,
    onPointerEnter: () => {
      setActive(index)
      setHeld(true)
    },
    onPointerLeave: () => setHeld(false),
  })

  return cardProps
}

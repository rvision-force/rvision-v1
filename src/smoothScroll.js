import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// null when the visitor prefers reduced motion: native scrolling is used then
let lenis = null

export function useSmoothScroll(locked) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    lenis = new Lenis({ autoRaf: true })
    return () => {
      lenis.destroy()
      lenis = null
    }
  }, [])

  // hold the page still while a popup is open
  useEffect(() => {
    if (locked) lenis?.stop()
    else lenis?.start()
  }, [locked])
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}

export function scrollToElement(el) {
  if (!el) return
  // leave room for the sticky header
  if (lenis) lenis.scrollTo(el, { offset: -90 })
  else el.scrollIntoView()
}

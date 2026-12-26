import { useEffect, useRef } from 'react'

const COLORS = ['#ffbb00', '#ff5500', '#0088ff', '#ffffff', '#ff4d8d', '#35e0a1']

// Canvas fireworks and confetti that fill the parent element.
// Changing `burst` fires an extra volley.
export function Celebration({ burst }) {
  const canvasRef = useRef(null)
  const fireRef = useRef(() => {})

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let parts = []
    let frame = 0
    let timer = 0
    let width = 0
    let height = 0

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)]

    const firework = (x = width * (0.1 + Math.random() * 0.8), y = height * (0.1 + Math.random() * 0.4)) => {
      const color = pick()
      for (let i = 0; i < 46; i += 1) {
        const angle = (Math.PI * 2 * i) / 46
        const speed = 1.5 + Math.random() * 3.5
        parts.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, g: 0.05, life: 1, fade: 0.014, size: 2.6, color, spin: null })
      }
    }

    const confetti = () => {
      for (let i = 0; i < 130; i += 1) {
        const left = i % 2 === 0
        parts.push({
          x: left ? 0 : width,
          y: height * 0.75,
          vx: (left ? 1 : -1) * (2 + Math.random() * 8),
          vy: -(4 + Math.random() * 9),
          g: 0.16,
          life: 1,
          fade: 0.006,
          size: 6 + Math.random() * 5,
          color: pick(),
          spin: Math.random() * Math.PI,
        })
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      parts = parts.filter((p) => p.life > 0 && p.y < height + 20)
      parts.forEach((p) => {
        p.vx *= 0.98
        p.vy = p.vy * 0.98 + p.g
        p.x += p.vx
        p.y += p.vy
        p.life -= p.fade
        ctx.globalAlpha = Math.max(p.life, 0)
        ctx.fillStyle = p.color
        if (p.spin === null) {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size * Math.max(p.life, 0), 0, Math.PI * 2)
          ctx.fill()
        } else {
          p.spin += 0.15
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.spin)
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, (p.size / 2) * Math.abs(Math.cos(p.spin * 1.7)) + 1)
          ctx.restore()
        }
      })
      frame = requestAnimationFrame(draw)
    }

    const stop = () => {
      cancelAnimationFrame(frame)
      clearInterval(timer)
    }

    // only animate while on screen
    const observer = new IntersectionObserver(([entry]) => {
      stop()
      if (!entry.isIntersecting) return
      frame = requestAnimationFrame(draw)
      timer = setInterval(() => !document.hidden && firework(), 1100)
    })

    resize()
    confetti()
    firework()
    observer.observe(canvas)
    window.addEventListener('resize', resize)

    fireRef.current = () => {
      confetti()
      for (let i = 0; i < 4; i += 1) firework()
    }

    return () => {
      stop()
      observer.disconnect()
      window.removeEventListener('resize', resize)
      fireRef.current = () => {}
    }
  }, [])

  useEffect(() => {
    if (burst > 0) fireRef.current()
  }, [burst])

  return <canvas ref={canvasRef} className="fl-celebration" aria-hidden="true" />
}

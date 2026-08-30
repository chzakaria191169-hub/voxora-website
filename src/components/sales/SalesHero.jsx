import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import './SalesHero.css'

/* ─── Canvas: reuses the exact AINetworkCanvas DNA from voxora.agency ─── */
function AINetworkCanvas() {
  const canvasRef = useRef(null)
  const mouse = useRef({ x: -9999, y: -9999 })
  const animRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let width, height, nodes

    const NODE_COUNT = 65
    const MAX_DIST   = 155
    const MOUSE_RADIUS = 200

    const resize = () => {
      width  = canvas.width  = canvas.offsetWidth
      height = canvas.height = canvas.offsetHeight
    }

    const createNodes = () => {
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x:     Math.random() * width,
        y:     Math.random() * height,
        vx:    (Math.random() - 0.5) * 0.38,
        vy:    (Math.random() - 0.5) * 0.38,
        radius: Math.random() * 1.5 + 0.8,
        /* trades palette: orange + violet */
        color:  Math.random() > 0.55 ? '234,88,12' : '139,92,246',
        pulse:  Math.random() * Math.PI * 2,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy; n.pulse += 0.018
        if (n.x < 0 || n.x > width)  n.vx *= -1
        if (n.y < 0 || n.y > height) n.vy *= -1

        const dx = n.x - mouse.current.x
        const dy = n.y - mouse.current.y
        const d  = Math.sqrt(dx * dx + dy * dy)
        if (d < MOUSE_RADIUS) {
          const f = (MOUSE_RADIUS - d) / MOUSE_RADIUS
          n.vx += (dx / d) * f * 0.28
          n.vy += (dy / d) * f * 0.28
        }

        const spd = Math.sqrt(n.vx * n.vx + n.vy * n.vy)
        if (spd > 1.4) { n.vx = (n.vx / spd) * 1.4; n.vy = (n.vy / spd) * 1.4 }

        const r = n.radius + Math.sin(n.pulse) * 0.45
        ctx.beginPath()
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${n.color},${0.45 + Math.sin(n.pulse) * 0.25})`
        ctx.fill()
      })

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const d  = Math.sqrt(dx * dx + dy * dy)
          if (d < MAX_DIST) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(139,92,246,${(1 - d / MAX_DIST) * 0.18})`
            ctx.lineWidth = 0.7
            ctx.stroke()
          }
        }
      }
      animRef.current = requestAnimationFrame(draw)
    }

    resize(); createNodes(); draw()

    const onResize      = () => { resize(); createNodes() }
    const onMouse       = e  => { const r = canvas.getBoundingClientRect(); mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top } }
    const onMouseLeave  = () => { mouse.current = { x: -9999, y: -9999 } }

    window.addEventListener('resize', onResize)
    canvas.addEventListener('mousemove', onMouse)
    canvas.addEventListener('mouseleave', onMouseLeave)

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', onResize)
      canvas.removeEventListener('mousemove', onMouse)
      canvas.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="sh-canvas" aria-hidden="true" />
}

/**
 * Section 1 — Personalized Hero
 * The most important section. Stops the scroll. Creates recognition.
 */
export default function SalesHero({ prospect }) {
  const { company, firstName, city, state } = prospect
  const isDefault = company === 'Your Staffing Agency'
  const locationStr = state ? `${city}, ${state}` : city

  return (
    <section className="sh" id="hero" aria-labelledby="hero-headline">
      <AINetworkCanvas />
      <div className="sh-orb sh-orb--left" aria-hidden="true" />
      <div className="sh-orb sh-orb--right" aria-hidden="true" />

      <div className="sh-content">
        {/* Badge */}
        <motion.div
          className="sh-badge"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          role="text"
        >
          <span className="sh-badge-dot" aria-hidden="true" />
          Skilled Trades Staffing · Personalized Brief
        </motion.div>

        {/* Headline */}
        <motion.h1
          id="hero-headline"
          className="sh-headline"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2 }}
        >
          {isDefault ? (
            <>
              Your next commercial staffing{' '}
              <span className="sh-headline-company">client may already be hiring.</span>
            </>
          ) : (
            <>
              <span className="sh-headline-company">{company}</span>,<br />
              your next commercial client{' '}
              may already be hiring.
            </>
          )}
        </motion.h1>

        {/* Supporting copy */}
        <motion.p
          className="sh-subtext"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35 }}
        >
          Voxora builds and operates the outbound system that finds commercial
          prospects, reaches the right decision-makers, and turns interest into
          qualified conversations for your staffing team.
        </motion.p>

        {/* Location context — appears only when personalized */}
        {!isDefault && (
          <motion.p
            className="sh-location"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            Prepared specifically for <strong>{company}</strong> in <strong>{locationStr}</strong>.
          </motion.p>
        )}

        {/* CTA */}
        <motion.div
          className="sh-cta-group"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.48 }}
        >
          <a href="#pipeline" className="sh-btn" aria-label="See how it works">
            See How It Works →
          </a>
          <p className="sh-trust">Built for Skilled Trades Staffing</p>
        </motion.div>
      </div>
    </section>
  )
}

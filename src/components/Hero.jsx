import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import './Hero.css'

/* ─── AI Network Canvas Animation ─── */
function AINetworkCanvas() {
  const canvasRef = useRef(null)
  const mouse = useRef({ x: -9999, y: -9999 })
  const animRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width, height, nodes

    const NODE_COUNT = 70
    const MAX_DIST = 160
    const MOUSE_RADIUS = 200

    function resize() {
      width = canvas.width = canvas.offsetWidth
      height = canvas.height = canvas.offsetHeight
    }

    function createNodes() {
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.5 + 1,
        color: Math.random() > 0.5 ? '139,92,246' : '6,182,212',
        pulse: Math.random() * Math.PI * 2,
      }))
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height)

      // Update + draw nodes
      nodes.forEach((n) => {
        n.x += n.vx
        n.y += n.vy
        n.pulse += 0.02

        if (n.x < 0 || n.x > width)  n.vx *= -1
        if (n.y < 0 || n.y > height) n.vy *= -1

        // Mouse repel
        const dx = n.x - mouse.current.x
        const dy = n.y - mouse.current.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < MOUSE_RADIUS) {
          const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS
          n.vx += (dx / dist) * force * 0.3
          n.vy += (dy / dist) * force * 0.3
        }

        // Speed limit
        const speed = Math.sqrt(n.vx * n.vx + n.vy * n.vy)
        if (speed > 1.5) { n.vx = (n.vx / speed) * 1.5; n.vy = (n.vy / speed) * 1.5 }

        // Pulse size
        const r = n.radius + Math.sin(n.pulse) * 0.5
        const alpha = 0.5 + Math.sin(n.pulse) * 0.3

        ctx.beginPath()
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${n.color},${alpha})`
        ctx.fill()
      })

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.25
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(139,92,246,${alpha})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      animRef.current = requestAnimationFrame(drawFrame)
    }

    resize()
    createNodes()
    drawFrame()

    const handleResize = () => { resize(); createNodes() }
    const handleMouse = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    const handleMouseLeave = () => { mouse.current = { x: -9999, y: -9999 } }

    window.addEventListener('resize', handleResize)
    canvas.addEventListener('mousemove', handleMouse)
    canvas.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', handleResize)
      canvas.removeEventListener('mousemove', handleMouse)
      canvas.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-canvas" />
}

/* ─── Hero Section ─── */
export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* AI Network Background */}
      <AINetworkCanvas />

      {/* Purple glow orbs */}
      <div className="hero-orb hero-orb--left" />
      <div className="hero-orb hero-orb--right" />

      {/* Content */}
      <div className="hero-content">

        {/* Badge */}
        <motion.div
          className="badge hero-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="badge-dot" />
          Founding Partner Program — Now Open
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="hero-headline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          Stop chasing clients.
          <br />
          Start{' '}
          <span className="text-gradient">attracting</span>{' '}
          them.
        </motion.h1>

        {/* Subtext */}
        <motion.p
          className="hero-subtext"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          Your best salesperson shouldn't spend their day copying emails into a CRM.
          <br />
          They should be closing. We handle everything before that conversation happens.
        </motion.p>

        {/* CTA */}
        <motion.div
          className="hero-cta-group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@voxora.team&su=Founding%20Partner%20Program%20Application" target="_blank" rel="noopener noreferrer" className="btn btn-primary hero-btn">
            Build Your Engine
            <span style={{ marginLeft: '0.25rem' }}>→</span>
          </a>
        </motion.div>

        {/* Trust Line */}
        <motion.p
          className="hero-trust"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
        >
          Enterprise-grade infrastructure · Privacy-first architecture · Built for results
        </motion.p>

      </div>
    </section>
  )
}

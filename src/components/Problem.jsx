import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Problem.css'

const problems = [
  {
    icon: '🔥',
    title: 'Burned Infrastructure',
    body: 'Your domain gets one chance. Send wrong, and every future email — forever — lands in spam. Most companies don\'t find out until it\'s too late.',
  },
  {
    icon: '⏳',
    title: 'The SDR Time Trap',
    body: 'Your team spends 4 hours a day researching contacts and building lists. That\'s 80 hours a month not closing. 80 hours of salary spent on a job a machine should do.',
  },
  {
    icon: '🎲',
    title: 'Flying Blind',
    body: "You don't know if your emails are being opened, ignored, or deleted. You invest in outreach and have no idea if it's working. That's not a strategy — that's gambling.",
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
  }),
}

function ProblemCard({ icon, title, body, index }) {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    card.style.setProperty('--mouse-x', `${x}px`)
    card.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <motion.div
      ref={cardRef}
      className="problem-card glass-card"
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      onMouseMove={handleMouseMove}
    >
      <div className="problem-card__glow" />
      <span className="problem-card__icon">{icon}</span>
      <h3 className="problem-card__title">{title}</h3>
      <p className="problem-card__body">{body}</p>
    </motion.div>
  )
}

export default function Problem() {
  const headRef = useRef(null)
  const inView = useInView(headRef, { once: true, margin: '-80px' })

  return (
    <section className="problem section" id="problem">
      <div className="container">

        <div ref={headRef} className="problem-header">
          <p className="section-label">The Reality</p>
          <motion.h2
            className="problem-headline"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Somewhere right now, your ideal client
            <br />
            is reading a competitor's email.
            <br />
            <span className="text-gradient">Is it yours?</span>
          </motion.h2>

          <motion.p
            className="problem-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Traditional outbound is broken. Here's what it's costing you every single day.
          </motion.p>
        </div>

        <div className="problem-grid">
          {problems.map((p, i) => (
            <ProblemCard key={p.title} {...p} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}

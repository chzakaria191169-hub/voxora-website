import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Solution.css'

const cards = [
  {
    tag: 'Voxora Intelligence™',
    headline: 'You stop sourcing data manually.',
    body: 'Our AI identifies your 101% perfect-match prospects with surgical precision. No random lists. No wasted outreach. Only the people who actually need what you offer.',
    color: '#8B5CF6',
  },
  {
    tag: 'Voxora Infrastructure™',
    headline: 'You stop worrying about deliverability.',
    body: 'We run on a private, enterprise-grade sending network. Your main domain never touches a cold email. Your brand stays protected — always.',
    color: '#06B6D4',
  },
  {
    tag: 'Voxora Reply Intelligence™',
    headline: 'You stop chasing replies.',
    body: 'Our AI detects every interest signal instantly. Positive replies are routed to your inbox within seconds. You open your email to find a conversation — not a task.',
    color: '#8B5CF6',
  },
]

export default function Solution() {
  const headRef = useRef(null)
  const inView = useInView(headRef, { once: true, margin: '-80px' })

  return (
    <section className="solution section" id="solution">
      <div className="container">

        {/* Header */}
        <div ref={headRef} className="solution-header">
          <p className="section-label">The Solution</p>

          <motion.h2
            className="solution-headline"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Introducing the{' '}
            <span className="text-gradient">Voxora Engine™</span>
            <br />
            Your Autonomous Growth Infrastructure.
          </motion.h2>

          <motion.p
            className="solution-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Not an agency. Not a tool. Not a person.
            <br />
            A multi-agent AI system purpose-built to run your outbound operation — end to end.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="solution-cards">
          {cards.map((card, i) => (
            <motion.div
              key={card.tag}
              className="solution-card glass-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: 'easeOut' }}
            >
              {/* Top accent line */}
              <div
                className="solution-card__accent"
                style={{ background: card.color }}
              />

              {/* Tag */}
              <span
                className="solution-card__tag"
                style={{ color: card.color, borderColor: `${card.color}30` }}
              >
                {card.tag}
              </span>

              {/* Content */}
              <h3 className="solution-card__headline">{card.headline}</h3>
              <p className="solution-card__body">{card.body}</p>

              {/* Bottom arrow */}
              <div className="solution-card__arrow" style={{ color: card.color }}>→</div>
            </motion.div>
          ))}
        </div>

        {/* Engine stat bar */}
        <motion.div
          className="solution-stats"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {[
            { value: '50+',    label: 'Automation Nodes' },
            { value: '24/7',   label: 'Always Running' },
            { value: '101%',   label: 'ICP Match Precision' },
            { value: '<60s',   label: 'Reply Detection Speed' },
          ].map((s) => (
            <div key={s.label} className="solution-stat">
              <span className="solution-stat__value text-gradient">{s.value}</span>
              <span className="solution-stat__label">{s.label}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

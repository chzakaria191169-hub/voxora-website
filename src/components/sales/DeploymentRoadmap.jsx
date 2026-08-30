import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const PHASES = [
  {
    range: 'Days 1–3',
    title: 'Infrastructure & Setup',
    items: [
      'Campaign targeting configuration',
      'Prospect data preparation and validation',
      'Sending infrastructure deployment',
      'Command Center setup with your agency branding',
      'Messaging strategy finalized',
    ],
  },
  {
    range: 'Days 4–7',
    title: 'Campaign Activation',
    items: [
      'Campaign launched to initial prospect set',
      'Deliverability monitoring begins',
      'Personalization verified across message variants',
      'Follow-up sequences activated',
      'Early performance signals reviewed',
    ],
  },
  {
    range: 'Days 7–14',
    title: 'Optimization & Monitoring',
    items: [
      'Incoming responses classified',
      'Positive conversations routed to your inbox',
      'Messaging refined based on early results',
      'Pipeline data updated in Command Center',
      'First campaign insights available',
    ],
  },
]

/**
 * Section 8 — 14-Day Deployment Roadmap
 * Clear timeline. No guaranteed results promises. Honest language.
 */
export default function DeploymentRoadmap() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="section" id="roadmap" aria-labelledby="roadmap-headline"
      style={{ padding: 'var(--space-32) var(--space-8)' }}
    >
      <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }} ref={ref}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-16)' }}>
          <p className="section-label">The Timeline</p>
          <motion.h2
            id="roadmap-headline"
            style={{ fontSize: 'var(--font-size-5xl)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.15, margin: 'var(--space-4) 0 var(--space-5)', color: 'var(--color-text-primary)' }}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            From setup to active outbound operation.
          </motion.h2>
          <motion.p
            style={{ fontSize: 'var(--font-size-lg)', color: 'var(--color-text-secondary)', maxWidth: 500, margin: '0 auto', lineHeight: 1.65 }}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            First campaign insights and optimization begin within the initial 14-day period.
          </motion.p>
        </div>

        {/* Timeline */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-6)' }}
          className="roadmap-grid">
          {PHASES.map((phase, i) => (
            <motion.div
              key={phase.range}
              className="glass-card"
              style={{ padding: 'var(--space-8)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12 }}
            >
              <p style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8B5CF6', marginBottom: 'var(--space-3)' }}>
                {phase.range}
              </p>
              <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-5)', lineHeight: 1.3 }}>
                {phase.title}
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {phase.items.map(item => (
                  <li key={item} style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', display: 'flex', gap: 'var(--space-2)', lineHeight: 1.5, alignItems: 'flex-start' }}>
                    <span style={{ color: '#8B5CF6', flexShrink: 0, fontWeight: 700 }}>·</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .roadmap-grid { grid-template-columns: 1fr !important; max-width: 520px; margin: 0 auto; }
        }
        @media (max-width: 480px) {
          #roadmap { padding: var(--space-24) var(--space-4) !important; }
        }
      `}</style>
    </section>
  )
}

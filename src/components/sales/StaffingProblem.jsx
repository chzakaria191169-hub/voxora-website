import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './SalesSections.css'

const PROBLEMS = [
  {
    icon: '🤝',
    title: 'Referral dependency is a growth ceiling',
    body: 'Referrals and existing relationships are valuable, but they are difficult to scale predictably. When those channels slow down, the pipeline slows with them. A staffing agency cannot control when a referral arrives.',
  },
  {
    icon: '⚡',
    title: 'Contractors hire before you know they need workers',
    body: 'Commercial contractors often need electricians, welders, HVAC technicians, or pipefitters on short notice. If your agency is not already visible to them, the conversation starts with a competitor.',
  },
  {
    icon: '⏳',
    title: 'Manual outreach does not scale without a system',
    body: 'Researching companies, finding decision-makers, writing personalized messages, following up, and tracking responses takes hours each day — time your team could spend on placements and client relationships.',
  },
]

/**
 * Section 2 — The Staffing Growth Bottleneck
 * Diagnoses the real problem: pipeline, not recruiters.
 */
export default function StaffingProblem() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="sp section" id="problem" aria-labelledby="problem-headline">
      <div className="sp__inner">
        <div className="sp__header" ref={ref}>
          <p className="section-label">The Reality</p>
          <motion.h2
            id="problem-headline"
            className="sp__headline"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Your recruiters aren't the bottleneck.{' '}
            <em>Your pipeline is.</em>
          </motion.h2>
          <motion.p
            className="sp__sub"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Most skilled trades staffing agencies are excellent at placing workers.
            The consistent challenge is generating a reliable flow of qualified
            commercial clients in the first place.
          </motion.p>
        </div>

        <div className="sp__cards">
          {PROBLEMS.map((p, i) => (
            <motion.div
              key={p.title}
              className="sp__card glass-card"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.12 }}
            >
              <span className="sp__icon" aria-hidden="true">{p.icon}</span>
              <h3 className="sp__card-title">{p.title}</h3>
              <p className="sp__card-body">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

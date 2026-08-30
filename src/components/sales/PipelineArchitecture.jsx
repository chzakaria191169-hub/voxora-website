import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './SalesSections.css'

const STAGES = [
  {
    num: '01',
    icon: '🔍',
    title: 'Discover',
    body: 'Identify commercial organizations that match the agency\'s target market — by industry, geography, company size, and project activity.',
  },
  {
    num: '02',
    icon: '🎯',
    title: 'Qualify',
    body: 'Filter to the contacts most likely to have relevant workforce needs: General Contractors, Project Managers, Operations Leaders, and Procurement decision-makers.',
  },
  {
    num: '03',
    icon: '✍️',
    title: 'Personalize',
    body: 'Craft messaging that speaks to the prospect\'s specific context — their industry, role, and likely workforce challenges — rather than generic outreach.',
  },
  {
    num: '04',
    icon: '📡',
    title: 'Reach',
    body: 'Launch controlled outbound campaigns through dedicated sending infrastructure, kept separate from the agency\'s primary business domain.',
  },
  {
    num: '05',
    icon: '🔁',
    title: 'Follow Up',
    body: 'Automatically continue the conversation with prospects who have not yet responded, based on a structured follow-up strategy.',
  },
  {
    num: '06',
    icon: '💬',
    title: 'Detect & Route',
    body: 'Identify meaningful replies and route positive conversations to the appropriate inbox so the sales team can take over and close.',
  },
]

/**
 * Sections 3 + 4 — Opportunity + Pipeline Architecture
 * Explains the mechanism. The "how" behind the system.
 */
export default function PipelineArchitecture() {
  const headerRef = useRef(null)
  const stagesRef = useRef(null)
  const headerIn  = useInView(headerRef, { once: true, margin: '-80px' })
  const stagesIn  = useInView(stagesRef, { once: true, margin: '-60px' })

  return (
    <section className="pa section" id="pipeline" aria-labelledby="pipeline-headline">
      <div className="pa__inner">
        {/* Header */}
        <div className="pa__header" ref={headerRef}>
          <p className="section-label">The System</p>
          <motion.h2
            id="pipeline-headline"
            className="pa__headline"
            initial={{ opacity: 0, y: 24 }}
            animate={headerIn ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            One operating system.{' '}
            <em>From prospect to qualified conversation.</em>
          </motion.h2>
          <motion.p
            className="pa__sub"
            initial={{ opacity: 0, y: 16 }}
            animate={headerIn ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Voxora Pipeline™ handles the entire outbound workflow — from
            identifying the right commercial prospects through to routing
            qualified conversations to your team.
          </motion.p>
        </div>

        {/* 6 Stages */}
        <div className="pa__stages" ref={stagesRef}>
          {STAGES.map((s, i) => (
            <motion.div
              key={s.num}
              className="pa__stage"
              initial={{ opacity: 0, y: 20 }}
              animate={stagesIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <p className="pa__stage-num">STAGE {s.num}</p>
              <span className="pa__stage-icon" aria-hidden="true">{s.icon}</span>
              <h3 className="pa__stage-title">{s.title}</h3>
              <p className="pa__stage-body">{s.body}</p>
              {i % 3 !== 2 && (
                <span className="pa__stage-connector" aria-hidden="true">→</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './CommandCenter.css'

const DEMO_REPLIES = [
  { initials: 'RC', role: 'VP Operations · Commercial GC', text: '"We\'re looking for electricians for two projects. Send your info."', badge: 'Interested', type: 'positive' },
  { initials: 'TM', role: 'Project Manager · Industrial Contractor', text: '"We need 4 certified welders starting next month. Can you help?"', badge: 'Replied', type: 'replied' },
  { initials: 'JS', role: 'Ops Director · General Contractor', text: '"Send over your rates and availability for HVAC coverage."', badge: 'Interested', type: 'positive' },
]

const PIPE_STAGES = ['Prospect', 'Contacted', 'Replied', 'Qualified', 'Opportunity']

/**
 * Section 5 — Command Center
 * Visual product showcase. Clearly labeled as illustrative model.
 * Shows the dashboard the client will actually log into.
 */
export default function CommandCenter({ prospect }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const companyName = prospect.company === 'Your Staffing Agency'
    ? 'Your Agency'
    : prospect.company

  return (
    <section className="cc section" id="command-center" aria-labelledby="cc-headline">
      <div className="cc__inner">
        {/* Header */}
        <div className="cc__header" ref={ref}>
          <p className="section-label">The Product</p>
          <motion.h2
            id="cc-headline"
            className="cc__headline"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Your outbound operation,{' '}
            <span className="text-gradient">in one place.</span>
          </motion.h2>
          <motion.p
            className="cc__sub"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            No spreadsheets. No scattered inboxes. No guessing what is happening.
            One view of your pipeline from first outreach to qualified conversation.
          </motion.p>
        </div>

        {/* Dashboard Frame */}
        <motion.div
          className="cc__frame"
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.25 }}
          role="img"
          aria-label="Voxora Command Center dashboard preview"
        >
          <span className="cc__frame-label">Illustrative System Model</span>

          {/* Topbar */}
          <div className="cc__topbar">
            <div className="cc__brand">
              <span className="cc__brand-logo">VOXORA</span>
              <span className="cc__brand-title">COMMAND CENTER · {companyName} Pipeline</span>
            </div>
            <div className="cc__status">
              <span className="cc__status-dot" aria-hidden="true" />
              Active
            </div>
          </div>

          {/* Body */}
          <div className="cc__body">
            {/* Sidebar */}
            <nav className="cc__sidebar" aria-label="Dashboard navigation">
              {[
                ['Pipeline Overview', true],
                ['Active Campaigns', false],
                ['Positive Replies', false],
                ['Campaign Settings', false],
              ].map(([label, active]) => (
                <div key={label} className={`cc__nav-item${active ? ' cc__nav-item--active' : ''}`}>
                  <span className="cc__nav-icon" aria-hidden="true" />
                  {label}
                </div>
              ))}
            </nav>

            {/* Main */}
            <main className="cc__main">
              {/* Stats */}
              <div className="cc__stats">
                {[
                  { label: 'Prospects', value: '10,000+', dim: false },
                  { label: 'Contacted', value: '8,420',   dim: false },
                  { label: 'Qualified Replies', value: '—', dim: true },
                  { label: 'Meetings', value: '—', dim: true },
                ].map(s => (
                  <div key={s.label} className="cc__stat">
                    <p className="cc__stat-label">{s.label}</p>
                    <p className={`cc__stat-value${s.dim ? ' cc__stat-value--dim' : ''}`}>{s.value}</p>
                  </div>
                ))}
              </div>

              {/* Pipeline stages */}
              <div className="cc__pipeline" role="presentation">
                <p className="cc__pipeline-label">Pipeline Stages</p>
                <div className="cc__pipeline-stages">
                  {PIPE_STAGES.map((stage, i) => (
                    <div key={stage} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div className="cc__pipe-stage">
                        <span className={`cc__pipe-dot${i < 2 ? ' cc__pipe-dot--active' : ''}`} aria-hidden="true" />
                        <span className="cc__pipe-name">{stage}</span>
                      </div>
                      {i < PIPE_STAGES.length - 1 && (
                        <span className="cc__pipe-arrow" aria-hidden="true">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Sample replies */}
              <div className="cc__replies">
                <p className="cc__replies-label">Example Conversations — Demo Data</p>
                {DEMO_REPLIES.map((r) => (
                  <div key={r.initials} className="cc__reply">
                    <div className="cc__reply-avatar" aria-hidden="true">{r.initials}</div>
                    <div className="cc__reply-content">
                      <p className="cc__reply-meta">{r.role}</p>
                      <p className="cc__reply-text">{r.text}</p>
                    </div>
                    <span className={`cc__reply-badge cc__reply-badge--${r.type}`}>
                      {r.badge}
                    </span>
                  </div>
                ))}
              </div>
            </main>
          </div>
        </motion.div>

        {/* Disclaimer */}
        <div className="cc__disclaimer">
          <p>
            Dashboard shown is an illustrative model of the Voxora Command Center architecture.
            Conversation examples are fictional and for illustration only.
          </p>
        </div>
      </div>
    </section>
  )
}

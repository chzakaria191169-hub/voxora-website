import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const INFRA_CARDS = [
  {
    icon: '🔒',
    title: 'Private Sending Infrastructure',
    body: 'Outbound sending infrastructure is maintained separately from the client\'s primary business domain. Cold outreach does not originate from your main brand domain.',
  },
  {
    icon: '📡',
    title: 'Controlled Campaign Volume',
    body: 'Campaigns are operated with measured, controlled sending practices rather than indiscriminate volume — which protects deliverability and sender reputation.',
  },
  {
    icon: '⚡',
    title: 'Reply Intelligence',
    body: 'Incoming responses are monitored and classified. Meaningful conversations are identified and routed to the appropriate inbox so nothing is missed.',
  },
  {
    icon: '🛡️',
    title: 'Privacy-First Architecture',
    body: 'Customer data, campaign data, and prospect information is handled within the system architecture and is not displayed publicly or shared externally.',
  },
]

const COMPARISON_ROWS = [
  { label: 'Prospect Research', manual: 'Manual — hours per week', voxora: 'Managed by the system' },
  { label: 'Outreach Execution', manual: 'Manual drafting and sending', voxora: 'Automated campaigns' },
  { label: 'Personalization', manual: 'Generic templates', voxora: 'Prospect-aware messaging' },
  { label: 'Follow-Up', manual: 'Easy to forget', voxora: 'Automated sequences' },
  { label: 'Reply Monitoring', manual: 'Manual inbox checking', voxora: 'Automated detection & routing' },
  { label: 'Pipeline Visibility', manual: 'Spreadsheets / scattered inboxes', voxora: 'Voxora Command Center' },
  { label: 'Operations', manual: 'Dependent on individual availability', voxora: 'Repeatable operating system' },
]

/**
 * Sections 9 + 10 — Infrastructure + Comparison
 * Builds trust through precision and honest differentiation.
 */
export default function InfrastructureAndComparison() {
  const infraRef = useRef(null)
  const compRef  = useRef(null)
  const infraIn  = useInView(infraRef, { once: true, margin: '-60px' })
  const compIn   = useInView(compRef,  { once: true, margin: '-60px' })

  return (
    <>
      {/* ── Infrastructure ── */}
      <section className="section" id="infrastructure" aria-labelledby="infra-headline"
        style={{ padding: 'var(--space-32) var(--space-8)' }}
      >
        <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-16)' }} ref={infraRef}>
            <p className="section-label">Built for B2B</p>
            <motion.h2
              id="infra-headline"
              style={{ fontSize: 'var(--font-size-5xl)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.15, margin: 'var(--space-4) 0 var(--space-5)', color: 'var(--color-text-primary)' }}
              initial={{ opacity: 0, y: 24 }}
              animate={infraIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              Built as infrastructure,{' '}
              <span className="text-gradient">not another marketing tool.</span>
            </motion.h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-6)' }}
            className="infra-grid">
            {INFRA_CARDS.map((c, i) => (
              <motion.div
                key={c.title}
                className="glass-card"
                style={{ padding: 'var(--space-8)' }}
                initial={{ opacity: 0, y: 18 }}
                animate={infraIn ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.1 }}
              >
                <span style={{ fontSize: '1.4rem', display: 'block', marginBottom: 'var(--space-4)' }} aria-hidden="true">{c.icon}</span>
                <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)', lineHeight: 1.3 }}>{c.title}</h3>
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>{c.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <style>{`
          @media (max-width: 700px) {
            .infra-grid { grid-template-columns: 1fr !important; }
          }
          @media (max-width: 480px) {
            #infrastructure { padding: var(--space-24) var(--space-4) !important; }
          }
        `}</style>
      </section>

      {/* ── Comparison ── */}
      <section className="section" id="comparison" aria-labelledby="comp-headline"
        style={{ padding: 'var(--space-32) var(--space-8)' }}
      >
        <div style={{ maxWidth: 900, margin: '0 auto' }} ref={compRef}>
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <p className="section-label">Why It's Different</p>
            <motion.h2
              id="comp-headline"
              style={{ fontSize: 'var(--font-size-5xl)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.15, margin: 'var(--space-4) 0', color: 'var(--color-text-primary)' }}
              initial={{ opacity: 0, y: 24 }}
              animate={compIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              Manual outbound vs.{' '}
              <span className="text-gradient">Voxora Pipeline™</span>
            </motion.h2>
          </div>

          <motion.div
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}
            initial={{ opacity: 0, y: 20 }}
            animate={compIn ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.15 }}
          >
            {/* Header row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderBottom: '1px solid var(--color-border)' }}>
              <div style={{ padding: 'var(--space-4) var(--space-6)', fontSize: 'var(--font-size-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)' }}>Area</div>
              <div style={{ padding: 'var(--space-4) var(--space-6)', fontSize: 'var(--font-size-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', borderLeft: '1px solid var(--color-border)' }}>Traditional Manual</div>
              <div style={{ padding: 'var(--space-4) var(--space-6)', fontSize: 'var(--font-size-xs)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8B5CF6', borderLeft: '1px solid var(--color-border)' }}>Voxora Pipeline™</div>
            </div>
            {COMPARISON_ROWS.map((row, i) => (
              <div key={row.label} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderBottom: i < COMPARISON_ROWS.length - 1 ? '1px solid var(--color-border)' : 'none' }}>
                <div style={{ padding: 'var(--space-4) var(--space-6)', fontSize: 'var(--font-size-sm)', fontWeight: 600, color: 'var(--color-text-secondary)' }}>{row.label}</div>
                <div style={{ padding: 'var(--space-4) var(--space-6)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)', borderLeft: '1px solid var(--color-border)' }}>{row.manual}</div>
                <div style={{ padding: 'var(--space-4) var(--space-6)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', borderLeft: '1px solid var(--color-border)', fontWeight: 500 }}>{row.voxora}</div>
              </div>
            ))}
          </motion.div>
        </div>
        <style>{`
          @media (max-width: 480px) {
            #comparison { padding: var(--space-24) var(--space-4) !important; }
          }
        `}</style>
      </section>
    </>
  )
}

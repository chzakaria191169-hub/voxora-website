import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

/**
 * Section 12 — Final CTA
 * The closing statement. Personalized. Direct. No fake urgency.
 */
export default function FinalCTA({ prospect }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const isDefault = prospect.company === 'Your Staffing Agency'
  const companyDisplay = isDefault ? 'your agency' : prospect.company

  const mailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=hello@voxora.team&su=${encodeURIComponent(`[Voxora Pipeline] Starting — ${prospect.company}`)}`

  return (
    <>
      {/* ── Final CTA ── */}
      <section
        className="section"
        id="contact"
        aria-labelledby="cta-headline"
        style={{ padding: 'var(--space-32) var(--space-8)' }}
      >
        <div style={{ maxWidth: 800, margin: '0 auto' }} ref={ref}>
          <motion.div
            style={{
              background: 'var(--color-surface)',
              border: '1px solid rgba(139,92,246,0.2)',
              borderRadius: 'var(--radius-2xl)',
              padding: 'var(--space-16) var(--space-12)',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75 }}
          >
            {/* Background glow */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%,-50%)',
                width: '600px',
                height: '400px',
                background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.08) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />

            <div style={{ position: 'relative', zIndex: 1 }}>
              <motion.p
                className="section-label"
                style={{ marginBottom: 'var(--space-5)' }}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5 }}
              >
                The Next Step
              </motion.p>

              <motion.h2
                id="cta-headline"
                style={{
                  fontSize: 'var(--font-size-5xl)',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.15,
                  color: 'var(--color-text-primary)',
                  marginBottom: 'var(--space-6)',
                }}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                {isDefault ? (
                  <>
                    Let's build a more predictable
                    <br />
                    <span className="text-gradient">outbound pipeline.</span>
                  </>
                ) : (
                  <>
                    <span className="text-gradient">{companyDisplay}</span>,
                    <br />
                    let's build a more predictable outbound pipeline.
                  </>
                )}
              </motion.h2>

              <motion.p
                style={{
                  fontSize: 'var(--font-size-lg)',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.65,
                  marginBottom: 'var(--space-10)',
                  maxWidth: 520,
                  margin: '0 auto var(--space-10)',
                }}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Send your initial $148 to begin setup. Your Command Center will
                be live within the first 14 days.
              </motion.p>

              <motion.div
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-4)' }}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <a
                  href={mailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 'var(--space-2)',
                    fontFamily: 'var(--font-family)',
                    fontWeight: 700,
                    fontSize: 'var(--font-size-lg)',
                    color: 'white',
                    background: 'var(--gradient-primary)',
                    border: 'none',
                    borderRadius: 'var(--radius-full)',
                    padding: 'var(--space-5) var(--space-12)',
                    textDecoration: 'none',
                    boxShadow: '0 0 40px rgba(139,92,246,0.3)',
                    transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                    maxWidth: 420,
                    justifyContent: 'center',
                  }}
                  className="final-cta-btn"
                  aria-label={`Build the ${companyDisplay} outbound pipeline`}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.boxShadow = '0 0 60px rgba(139,92,246,0.5)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 0 40px rgba(139,92,246,0.3)' }}
                >
                  Build the {companyDisplay.replace('your agency', 'Your Agency')} pipeline →
                </a>
                <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                  $148 today · $149 at deployment · No long-term contract
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <style>{`
          @media (max-width: 600px) {
            #contact { padding: var(--space-24) var(--space-4) !important; }
            #contact > div > div { padding: var(--space-10) var(--space-6) !important; }
            #cta-headline { font-size: var(--font-size-4xl) !important; }
            .final-cta-btn { padding: var(--space-4) var(--space-8) !important; font-size: var(--font-size-base) !important; width: 100%; }
          }
        `}</style>
      </section>

      {/* ── Footer ── */}
      <footer
        style={{
          borderTop: '1px solid var(--color-border)',
          padding: 'var(--space-12) var(--space-8)',
        }}
        role="contentinfo"
      >
        <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-6)', marginBottom: 'var(--space-8)' }}>
            <div>
              <span className="text-gradient" style={{ fontSize: '1.05rem', fontWeight: 800, letterSpacing: '0.06em' }}>VOXORA</span>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)', marginTop: 'var(--space-1)' }}>
                Managed Outbound Infrastructure for Staffing Agencies.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 'var(--space-2)' }}>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@voxora.team"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', textDecoration: 'none', transition: 'color 0.15s ease' }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}
              >
                hello@voxora.team
              </a>
              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                © 2025 Voxora. All rights reserved.
              </p>
            </div>
          </div>
          <div style={{ height: 1, background: 'var(--color-border)', marginBottom: 'var(--space-6)' }} />
          <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', textAlign: 'center' }}>
            Voxora Pipeline™ · Voxora Command Center™ · Voxora Infrastructure™
          </p>
        </div>

        <style>{`
          @media (max-width: 600px) {
            footer > div > div:first-child { flex-direction: column; align-items: flex-start; }
            footer > div > div:first-child > div:last-child { align-items: flex-start; }
          }
        `}</style>
      </footer>
    </>
  )
}

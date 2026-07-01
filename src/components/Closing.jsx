import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import './Closing.css'

const trustItems = [
  { icon: '🔒', title: 'Private Sending Infrastructure',  body: 'Your main domain never touches a cold email. We operate on our own dedicated network.' },
  { icon: '📡', title: 'AI-Monitored 24/7',               body: 'The Voxora AI Network™ never sleeps. Every signal is tracked around the clock.' },
  { icon: '🏗️', title: 'Built on Enterprise Technology',  body: 'Powered by battle-tested infrastructure used by enterprise teams worldwide.' },
  { icon: '🛡️', title: 'Privacy-First Architecture',      body: 'Your data, your client list, your conversations — always protected and never shared.' },
]

const faqs = [
  {
    q: 'Do I need a technical team to manage this?',
    a: 'No. The Voxora Engine™ is fully managed by us. You only see one thing: results in your inbox.',
  },
  {
    q: 'Will my domain get burned or blacklisted?',
    a: "Never. We operate on our own private sending infrastructure. Your brand domain stays completely untouched and protected.",
  },
  {
    q: 'What do I actually receive at the end?',
    a: 'Qualified conversations with real decision-makers, routed directly to your inbox. We handle everything before that moment.',
  },
  {
    q: 'How is this different from hiring an SDR?',
    a: 'An SDR works 8 hours a day, needs onboarding, gets sick, and quits. The Voxora AI Network™ works 24/7 with zero ramp time and zero error margin.',
  },
  {
    q: 'What is the Founding Partner Program?',
    a: 'We onboard a limited number of clients per month to guarantee exceptional, measurable results for each one. Apply to be considered.',
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq-item ${open ? 'faq-item--open' : ''}`}>
      <button className="faq-question" onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <ChevronDown size={16} color="var(--color-text-tertiary)" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="faq-answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <p>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Closing() {
  const trustRef = useRef(null)
  const faqRef   = useRef(null)
  const ctaRef   = useRef(null)
  const trustIn  = useInView(trustRef, { once: true, margin: '-80px' })
  const faqIn    = useInView(faqRef,   { once: true, margin: '-80px' })
  const ctaIn    = useInView(ctaRef,   { once: true, margin: '-80px' })

  return (
    <>
      {/* ── Trust Layer ── */}
      <section className="trust section" id="trust">
        <div className="container">
          <div ref={trustRef} className="trust-header">
            <p className="section-label">Infrastructure</p>
            <motion.h2
              className="trust-headline"
              initial={{ opacity: 0, y: 30 }}
              animate={trustIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              Enterprise-Grade.
              <br />
              <span className="text-gradient">By Design.</span>
            </motion.h2>
          </div>

          <div className="trust-grid">
            {trustItems.map((item, i) => (
              <motion.div
                key={item.title}
                className="trust-card glass-card"
                initial={{ opacity: 0, y: 30 }}
                animate={trustIn ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <span className="trust-card__icon">{item.icon}</span>
                <h3 className="trust-card__title">{item.title}</h3>
                <p className="trust-card__body">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="faq section" id="faq">
        <div className="container">
          <div ref={faqRef} className="faq-header">
            <p className="section-label">Questions</p>
            <motion.h2
              className="faq-headline"
              initial={{ opacity: 0, y: 30 }}
              animate={faqIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              Everything you need to know.
            </motion.h2>
          </div>

          <motion.div
            className="faq-list"
            initial={{ opacity: 0, y: 20 }}
            animate={faqIn ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {faqs.map((f) => <FAQItem key={f.q} {...f} />)}
          </motion.div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="final-cta section" id="contact">
        <div className="container">
          <div ref={ctaRef} className="final-cta__inner">
            <div className="final-cta__glow" />

            <motion.p
              className="section-label"
              initial={{ opacity: 0 }}
              animate={ctaIn ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
            >
              The Decision
            </motion.p>

            <motion.h2
              className="final-cta__headline"
              initial={{ opacity: 0, y: 30 }}
              animate={ctaIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Your competitors are sending emails
              <br />
              right now.
              <br />
              <span className="text-gradient">Are you in their inbox?</span>
            </motion.h2>

            <motion.p
              className="final-cta__sub"
              initial={{ opacity: 0, y: 20 }}
              animate={ctaIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              Every day you wait is a qualified conversation handed to someone else.
              <br />
              The infrastructure is ready. The data is waiting.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ctaIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="final-cta__actions"
            >
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@voxora.team&su=Founding%20Partner%20Program%20Application" target="_blank" rel="noopener noreferrer" className="btn btn-primary final-cta__btn">
                Claim Your Spot Today →
              </a>
              <p className="final-cta__note">
                Limited monthly onboarding · Serious applicants only
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-brand">
              <span className="footer-logo text-gradient">VOXORA</span>
              <p className="footer-tagline">AI-Powered Outbound Infrastructure.</p>
            </div>
            <div className="footer-right">
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@voxora.team" target="_blank" rel="noopener noreferrer" className="footer-email">
                hello@voxora.team
              </a>
              <p className="footer-copy">© 2025 Voxora. All rights reserved.</p>
            </div>
          </div>
          <div className="footer-divider" />
          <p className="footer-sub">
            Voxora Engine™ · Voxora Command Center™ · Voxora Intelligence™ · Voxora Infrastructure™
          </p>
        </div>
      </footer>
    </>
  )
}

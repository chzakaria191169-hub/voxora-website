import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    q: 'Is this just a lead list?',
    a: 'No. Prospect data is one component of the system. Voxora Pipeline™ operates the broader outbound workflow: targeting, personalized campaign execution, automated follow-up sequences, reply detection, and pipeline visibility through the Command Center.',
  },
  {
    q: 'What exactly am I paying for?',
    a: 'The managed outbound infrastructure, prospect sourcing and validation workflow, campaign execution, follow-up automation, reply intelligence, and the Voxora Command Center. You are buying an operating system — not a list or a tool to operate yourself.',
  },
  {
    q: 'Does this use my main business domain for cold outreach?',
    a: 'The outbound architecture is designed to keep cold sending separated from your primary business domain where appropriate. We operate through dedicated sending infrastructure for this purpose.',
  },
  {
    q: 'Where do replies go?',
    a: 'Meaningful replies are detected and routed to your designated inbox. Your sales team takes over from that point — Voxora handles everything before the human conversation.',
  },
  {
    q: 'What happens after someone replies?',
    a: 'The system identifies the response, classifies it, and routes the conversation to you. Your team handles the relationship, qualification, and closing process from there.',
  },
  {
    q: 'Do I need a technical team to manage this?',
    a: 'No. Voxora Pipeline™ is fully managed. Your primary focus is on responding to qualified conversations and closing the opportunities that come through.',
  },
  {
    q: 'Do I have to sign a long-term contract?',
    a: 'No long-term contract is required under the Founding Partner offer. You can cancel according to the applicable billing terms. The $148 starting payment begins the setup and deployment process.',
  },
]

function FAQItem({ q, a, index, inView }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      style={{
        borderBottom: '1px solid var(--color-border)',
      }}
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.07 }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          background: 'none',
          border: 'none',
          padding: 'var(--space-6) 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--space-4)',
          cursor: 'pointer',
          textAlign: 'left',
          fontFamily: 'var(--font-family)',
        }}
        aria-expanded={open}
      >
        <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 600, color: 'var(--color-text-primary)', lineHeight: 1.4 }}>
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.22 }}
          style={{ flexShrink: 0, color: 'var(--color-text-tertiary)' }}
          aria-hidden="true"
        >
          <ChevronDown size={16} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-secondary)',
              lineHeight: 1.7,
              paddingBottom: 'var(--space-6)',
            }}>
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/**
 * Section 11 — FAQ
 * Executive-level objection handling. Direct, honest, no hype.
 */
export default function SalesFAQ() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      className="section"
      id="faq"
      aria-labelledby="faq-headline"
      style={{ padding: 'var(--space-32) var(--space-8)' }}
    >
      <div style={{ maxWidth: 720, margin: '0 auto' }} ref={ref}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
          <p className="section-label">Questions</p>
          <motion.h2
            id="faq-headline"
            style={{
              fontSize: 'var(--font-size-5xl)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
              margin: 'var(--space-4) 0 var(--space-5)',
              color: 'var(--color-text-primary)',
            }}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Straight answers.
          </motion.h2>
          <motion.p
            style={{
              fontSize: 'var(--font-size-lg)',
              color: 'var(--color-text-secondary)',
              lineHeight: 1.65,
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Common questions from staffing executives evaluating Voxora Pipeline™.
          </motion.p>
        </div>

        <div>
          {FAQS.map((faq, i) => (
            <FAQItem key={faq.q} {...faq} index={i} inView={inView} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 480px) {
          #faq { padding: var(--space-24) var(--space-4) !important; }
        }
      `}</style>
    </section>
  )
}

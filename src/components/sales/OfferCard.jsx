import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './OfferCard.css'

const FEATURES = [
  { title: 'Targeted Prospect Sourcing', desc: 'Prospects matched to your defined commercial staffing target market.' },
  { title: 'Data Validation', desc: 'Contact data cleaned and validated before campaigns go live.' },
  { title: 'Personalized Outreach', desc: 'Messaging adapted to the prospect\'s industry, role, and context.' },
  { title: 'Automated Follow-Ups', desc: 'Structured follow-up sequences that continue the conversation without manual chasing.' },
  { title: 'Dedicated Sending Infrastructure', desc: 'Outbound infrastructure separated from your primary business domain.' },
  { title: 'Reply Detection', desc: 'Meaningful replies identified and routed to the appropriate inbox.' },
  { title: 'Voxora Command Center', desc: 'Your branded view of campaign activity and pipeline.' },
  { title: 'Ongoing Campaign Management', desc: 'Voxora operates the system — not another tool for you to manage.' },
]

/**
 * Section 7 — The Offer
 * The commercial centerpiece. Clear, honest, no fake scarcity.
 */
export default function OfferCard({ prospect }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const company = prospect.company === 'Your Staffing Agency' ? 'your agency' : prospect.company

  const mailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=hello@voxora.team&su=${encodeURIComponent(`[Voxora Pipeline] Starting — ${prospect.company}`)}`

  return (
    <section className="oc section" id="offer" aria-labelledby="oc-headline">
      <div className="oc__inner" ref={ref}>
        {/* Header */}
        <div className="oc__header">
          <p className="section-label">The Offer</p>
          <motion.h2
            id="oc-headline"
            className="oc__headline"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Meet the Voxora Pipeline™
          </motion.h2>
          <motion.p
            className="oc__sub"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            A managed outbound operating system built for Skilled Trades Staffing agencies.
          </motion.p>
        </div>

        {/* The card */}
        <motion.div
          className="oc__card"
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.2 }}
        >
          <div className="oc__card-glow" aria-hidden="true" />

          {/* Founding badge */}
          <div className="oc__founder-badge" role="text">
            ✦ Founding Partner Rate — Limited Onboarding
          </div>

          {/* Pricing */}
          <div className="oc__pricing">
            <p className="oc__price-original">$497 / month</p>
            <p className="oc__price-main">$297</p>
            <p className="oc__price-period">
              / month{' '}
              <span>· Founding Partner Rate</span>
            </p>
          </div>

          {/* Features */}
          <ul className="oc__features" aria-label="What is included">
            {FEATURES.map(f => (
              <li key={f.title} className="oc__feature">
                <span className="oc__check" aria-hidden="true">✓</span>
                <span className="oc__feature-text">
                  <strong>{f.title}</strong> — {f.desc}
                </span>
              </li>
            ))}
          </ul>

          {/* Split payment */}
          <div className="oc__split">
            <p className="oc__split-headline">How payment works</p>
            <div className="oc__split-steps">
              <div className="oc__split-step">
                <p className="oc__split-amount">$148</p>
                <p className="oc__split-desc">Paid today to begin setup, targeting, and infrastructure deployment</p>
              </div>
              <div className="oc__split-arrow" aria-hidden="true">→</div>
              <div className="oc__split-step">
                <p className="oc__split-amount">$149</p>
                <p className="oc__split-desc">Charged after initial deployment — when your Command Center is live</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="oc__cta-area">
            <a
              href={mailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="oc__cta-btn"
              aria-label="Start with $148"
            >
              Start With $148 →
            </a>
            <p className="oc__cta-note">
              Initial deployment · No long-term contract
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

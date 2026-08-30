import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './UnitEconomics.css'

/**
 * Section 6 — Unit Economics
 * Transparent, conservative ROI model.
 * Clearly labeled as illustrative. No invented industry benchmarks.
 */
export default function UnitEconomics() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="ue section" id="economics" aria-labelledby="ue-headline">
      <div className="ue__inner" ref={ref}>
        {/* Header */}
        <div className="ue__header">
          <p className="section-label">The Economics</p>
          <motion.h2
            id="ue-headline"
            className="ue__headline"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            The economics are simple.
          </motion.h2>
          <motion.p
            className="ue__sub"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            You don't need hundreds of new accounts. You need the right
            conversation — and a repeatable way to generate them.
          </motion.p>
        </div>

        {/* Main card */}
        <motion.div
          className="ue__card"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="ue__row">
            {/* Left: Cost */}
            <div className="ue__col ue__col--left">
              <p className="ue__col-label">Your monthly investment</p>
              <p className="ue__price">$297</p>
              <p className="ue__price-sub">per month · Founding Partner Rate</p>
              <ul className="ue__list">
                <li>Targeted prospect sourcing</li>
                <li>Data validation</li>
                <li>Personalized outreach campaigns</li>
                <li>Automated follow-up sequences</li>
                <li>Dedicated sending infrastructure</li>
                <li>Reply detection &amp; routing</li>
                <li>Voxora Command Center access</li>
                <li>Ongoing campaign management</li>
              </ul>
            </div>

            {/* Divider */}
            <div className="ue__divider-col" aria-hidden="true">
              <span className="ue__vs">vs</span>
            </div>

            {/* Right: Return */}
            <div className="ue__col">
              <p className="ue__col-label">Illustrative scenario</p>
              <div className="ue__scenario">
                <div className="ue__scenario-row">
                  <p className="ue__scenario-label">Your average placement or account value</p>
                  <p className="ue__scenario-val">Varies by agency &amp; trade</p>
                  <p className="ue__scenario-note">Skilled trades placement fees range significantly depending on your market, trade type, and client agreement.</p>
                </div>
                <div className="ue__scenario-row">
                  <p className="ue__scenario-label">Qualified conversations needed to break even</p>
                  <p className="ue__scenario-val">One additional placement</p>
                  <p className="ue__scenario-note">If one new placement generates more revenue than $297, the system has covered its monthly cost.</p>
                </div>
                <div className="ue__scenario-row">
                  <p className="ue__scenario-label">What Voxora handles for you</p>
                  <p className="ue__scenario-val">Everything before the conversation</p>
                  <p className="ue__scenario-note">Your team handles closing. We handle the pipeline.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Key point */}
          <div className="ue__point">
            <p>
              <strong>The core question is straightforward:</strong> if one additional
              commercial client or placement per month generates more than your monthly
              system cost, the system has already justified itself for that month.
              The goal of Voxora Pipeline™ is to create a consistent, repeatable
              flow of qualified conversations — rather than relying on referrals or
              manual prospecting alone.
            </p>
          </div>
        </motion.div>

        {/* Disclaimer */}
        <div className="ue__disclaimer">
          <p>
            Illustrative economics only. Actual revenue per placement varies
            by agency, trade, geography and client agreement. Voxora does not
            guarantee specific revenue outcomes or placement volumes.
          </p>
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import './ProspectContextBar.css'

/**
 * Section 0 — Personalized Context Bar
 * Subtly signals: "This page was built specifically for you."
 * Appears above the navbar as a thin premium banner.
 */
export default function ProspectContextBar({ prospect }) {
  const { company, firstName, city, state, industry } = prospect
  const isDefault = company === 'Your Staffing Agency'

  const locationStr = state ? `${city}, ${state}` : city

  return (
    <motion.div
      className="pcb"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      role="banner"
      aria-label="Personalized page context"
    >
      <div className="pcb__inner">
        <div className="pcb__left">
          <span className="pcb__star" aria-hidden="true">✦</span>
          {isDefault ? (
            <span className="pcb__text">
              Prepared for <strong>Skilled Trades Staffing Agencies</strong>
            </span>
          ) : (
            <span className="pcb__text">
              Prepared specifically for <strong>{firstName}</strong>
              {' · '}
              <strong>{company}</strong>
              {' · '}
              {locationStr}
            </span>
          )}
        </div>
        <span className="pcb__tag">{industry}</span>
      </div>
    </motion.div>
  )
}

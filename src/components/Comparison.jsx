import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { X, Check } from 'lucide-react'
import './Comparison.css'

const rows = [
  { label: 'Operation Mode',         old: 'Manual & guesswork',            new: 'Fully autonomous AI' },
  { label: 'Prospect Targeting',     old: 'Random contact lists',          new: 'Surgical micro-targeting (101% ICP)' },
  { label: 'Email Copy',             old: 'Generic copy-paste templates',  new: 'AI hyper-personalized per prospect' },
  { label: 'Sending Infrastructure', old: 'Shared, often blacklisted IPs', new: 'Private enterprise network' },
  { label: 'Domain Safety',          old: 'Your domain at constant risk',  new: 'Your domain never touched' },
  { label: 'Reply Handling',         old: 'Manual inbox monitoring',       new: 'Instant AI detection & routing' },
  { label: 'Results Visibility',     old: 'No data, no reporting',         new: 'Voxora Command Center™ — live' },
  { label: 'Working Hours',          old: '8 hours/day, 5 days/week',      new: '24 hours/day, 7 days/week' },
]

export default function Comparison() {
  const headRef = useRef(null)
  const inView  = useInView(headRef, { once: true, margin: '-80px' })

  return (
    <section className="comparison section" id="comparison">
      <div className="container">

        {/* Header */}
        <div ref={headRef} className="comparison-header">
          <p className="section-label">Why Voxora</p>
          <motion.h2
            className="comparison-headline"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Infrastructure vs. Agency.
            <br />
            <span className="text-gradient">The difference is everything.</span>
          </motion.h2>
        </div>

        {/* Table */}
        <motion.div
          className="comparison-table"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
        >
          {/* Table Header */}
          <div className="comparison-row comparison-row--header">
            <div className="comparison-cell comparison-cell--label" />
            <div className="comparison-cell comparison-cell--old">
              <span>Traditional Agency</span>
            </div>
            <div className="comparison-cell comparison-cell--new">
              <span className="text-gradient">Voxora Engine™</span>
            </div>
          </div>

          {/* Table Rows */}
          {rows.map((row, i) => (
            <motion.div
              key={row.label}
              className="comparison-row"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <div className="comparison-cell comparison-cell--label">
                {row.label}
              </div>
              <div className="comparison-cell comparison-cell--old">
                <X className="comparison-icon comparison-icon--x" size={14} />
                {row.old}
              </div>
              <div className="comparison-cell comparison-cell--new">
                <Check className="comparison-icon comparison-icon--check" size={14} />
                {row.new}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

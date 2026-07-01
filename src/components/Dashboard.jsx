import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Dashboard.css'

const stats = [
  { label: 'Emails Sent',     value: '12,480', change: '+18%' },
  { label: 'Open Rate',       value: '47.3%',  change: '+6%'  },
  { label: 'Reply Rate',      value: '8.9%',   change: '+3%'  },
  { label: 'Meetings Booked', value: '34',      change: '+12%' },
]

const leads = [
  { name: 'James Carter',    company: 'TechStaff Pro',    status: 'Interested',  time: '2m ago' },
  { name: 'Sarah Mitchell',  company: 'BuildTrade Co.',   status: 'Replied',     time: '14m ago' },
  { name: 'David Okafor',    company: 'EliteHire Agency', status: 'Meeting Set', time: '1h ago' },
  { name: 'Lisa Fernandez',  company: 'SkillBridge Inc.', status: 'Interested',  time: '2h ago' },
]

const chartBars = [28, 45, 38, 62, 55, 70, 48, 80, 65, 90, 75, 95]

const statusColor = {
  'Interested':  '#8B5CF6',
  'Replied':     '#06B6D4',
  'Meeting Set': '#10B981',
}

function DashboardMockup() {
  return (
    <div className="db-mockup">
      {/* Header bar */}
      <div className="db-topbar">
        <div className="db-topbar__left">
          <span className="db-logo">VOXORA</span>
          <span className="db-badge-live">
            <span className="db-dot" />
            Live
          </span>
        </div>
        <div className="db-topbar__right">
          <span className="db-avatar">JC</span>
        </div>
      </div>

      {/* Stats row */}
      <div className="db-stats">
        {stats.map((s) => (
          <div key={s.label} className="db-stat">
            <span className="db-stat__label">{s.label}</span>
            <span className="db-stat__value">{s.value}</span>
            <span className="db-stat__change">{s.change}</span>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="db-chart">
        <div className="db-chart__header">
          <span>Pipeline Activity</span>
          <span className="db-chart__period">Last 30 days</span>
        </div>
        <div className="db-chart__bars">
          {chartBars.map((h, i) => (
            <div key={i} className="db-chart__bar-wrap">
              <motion.div
                className="db-chart__bar"
                style={{ height: `${h}%` }}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.04, ease: 'easeOut' }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Leads table */}
      <div className="db-table">
        <div className="db-table__header">
          <span>Recent Positive Replies</span>
        </div>
        {leads.map((l, i) => (
          <motion.div
            key={l.name}
            className="db-table__row"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: i * 0.08 }}
          >
            <div className="db-table__avatar">
              {l.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="db-table__info">
              <span className="db-table__name">{l.name}</span>
              <span className="db-table__company">{l.company}</span>
            </div>
            <div className="db-table__meta">
              <span
                className="db-table__status"
                style={{ color: statusColor[l.status], borderColor: `${statusColor[l.status]}30` }}
              >
                {l.status}
              </span>
              <span className="db-table__time">{l.time}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default function Dashboard() {
  const headRef = useRef(null)
  const inView  = useInView(headRef, { once: true, margin: '-80px' })

  return (
    <section className="dashboard section" id="dashboard">
      <div className="container">

        <div ref={headRef} className="dashboard-header">
          <p className="section-label">Voxora Command Center™</p>
          <motion.h2
            className="dashboard-headline"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Total Visibility.
            <br />
            <span className="text-gradient">Zero Complexity.</span>
          </motion.h2>
          <motion.p
            className="dashboard-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Most outbound is a black box. Not yours. Watch your pipeline grow in
            real-time — from first email to booked meeting — without touching a single setting.
          </motion.p>
        </div>

        {/* Floating mockup */}
        <motion.div
          className="dashboard-mockup-wrap"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          {/* Glow behind */}
          <div className="dashboard-glow" />

          {/* Floating animation wrapper */}
          <div className="dashboard-float">
            <DashboardMockup />
          </div>
        </motion.div>

      </div>
    </section>
  )
}

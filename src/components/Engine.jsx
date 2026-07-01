import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Engine.css'

const steps = [
  {
    number: '01',
    tag:    'Voxora Intelligence™',
    title:  'Lead Discovery',
    body:   'Our AI scans millions of data points to identify your exact ICP. Not broad verticals — the specific 500 decision-makers who are actively looking for what you offer right now.',
    color:  '#8B5CF6',
    icon:   '🔍',
  },
  {
    number: '02',
    tag:    'Voxora Intelligence™',
    title:  'AI Qualification',
    body:   'Every contact passes a multi-layer filter. Company size, tech stack, hiring signals, growth indicators — only the 101% matches advance to the next stage.',
    color:  '#7C3AED',
    icon:   '🧠',
  },
  {
    number: '03',
    tag:    'Voxora Engine™',
    title:  'Hyper-Personalization',
    body:   "Each email is written around that person's exact pain — their industry, their role, their recent activity. It reads like it was written by someone who did 3 hours of research. It wasn't.",
    color:  '#06B6D4',
    icon:   '✍️',
  },
  {
    number: '04',
    tag:    'Voxora Infrastructure™',
    title:  'Private Infrastructure Deployment',
    body:   'Emails are sent through our enterprise-grade private network. No shared infrastructure. No blacklisted IPs. Your deliverability is protected at every layer.',
    color:  '#0891B2',
    icon:   '🏗️',
  },
  {
    number: '05',
    tag:    'Voxora Reply Intelligence™',
    title:  'Reply Detection',
    body:   'The moment a prospect shows interest, our AI classifies the reply in under 60 seconds. Positive signals are routed to you instantly. Nothing slips through.',
    color:  '#8B5CF6',
    icon:   '⚡',
  },
  {
    number: '06',
    tag:    'Result',
    title:  'Qualified Conversation Delivered',
    body:   'You open your inbox. A real conversation — with a real decision-maker who is interested — is waiting for you. Your only job now is to close.',
    color:  '#10B981',
    icon:   '🏆',
  },
]

function EngineStep({ step, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const isLast = index === steps.length - 1

  return (
    <div className="engine-step" ref={ref}>

      {/* Left: Number + Line */}
      <div className="engine-step__track">
        <motion.div
          className="engine-step__node"
          style={{ borderColor: inView ? step.color : 'var(--color-border)' }}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <motion.div
            className="engine-step__node-fill"
            style={{ background: step.color }}
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ duration: 0.35, delay: 0.25 }}
          />
        </motion.div>

        {!isLast && (
          <div className="engine-step__line">
            <motion.div
              className="engine-step__line-fill"
              style={{ background: `linear-gradient(to bottom, ${step.color}, ${steps[index + 1].color})` }}
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4, ease: 'easeInOut' }}
            />
          </div>
        )}
      </div>

      {/* Right: Content */}
      <motion.div
        className="engine-step__content glass-card"
        initial={{ opacity: 0, x: 30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.55, delay: 0.15, ease: 'easeOut' }}
        style={{
          '--accent': step.color,
          borderColor: inView ? `${step.color}25` : 'var(--color-border)',
        }}
      >
        <div className="engine-step__header">
          <span className="engine-step__icon">{step.icon}</span>
          <div>
            <span
              className="engine-step__tag"
              style={{ color: step.color }}
            >
              {step.tag}
            </span>
            <h3 className="engine-step__title">{step.title}</h3>
          </div>
          <span className="engine-step__number">{step.number}</span>
        </div>
        <p className="engine-step__body">{step.body}</p>

        {/* Accent glow on hover */}
        <div
          className="engine-step__glow"
          style={{ background: `radial-gradient(ellipse at top left, ${step.color}15, transparent 60%)` }}
        />
      </motion.div>

    </div>
  )
}

export default function Engine() {
  const headRef = useRef(null)
  const inView = useInView(headRef, { once: true, margin: '-80px' })

  return (
    <section className="engine section" id="engine">
      <div className="container">

        {/* Header */}
        <div ref={headRef} className="engine-header">
          <p className="section-label">How It Works</p>
          <motion.h2
            className="engine-headline"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Inside the{' '}
            <span className="text-gradient">Voxora Engine™</span>
          </motion.h2>
          <motion.p
            className="engine-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Six layers of intelligence. One outcome: a qualified conversation in your inbox.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="engine-timeline">
          {steps.map((step, i) => (
            <EngineStep key={step.number} step={step} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}

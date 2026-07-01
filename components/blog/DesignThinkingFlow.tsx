'use client'
import { motion } from 'framer-motion'
import { Heart, Target, Lightbulb, Hammer, FlaskConical } from 'lucide-react'

const STAGES = [
  { icon: Heart, label: 'Empathize', desc: 'Understand the person', color: '#f472b6' },
  { icon: Target, label: 'Define', desc: 'Frame the real problem', color: '#818cf8' },
  { icon: Lightbulb, label: 'Ideate', desc: 'Explore simpler paths', color: '#fbbf24' },
  { icon: Hammer, label: 'Prototype', desc: 'Build the smallest thing', color: '#22d3ee' },
  { icon: FlaskConical, label: 'Test', desc: 'Learn, then repeat', color: '#34d399' },
]

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number]

export default function DesignThinkingFlow() {
  return (
    <div className="my-12 rounded-3xl p-8 sm:p-10 glass">
      <p className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-8 text-center">
        The process I follow now
      </p>

      {/* Desktop: horizontal flow */}
      <div className="hidden md:flex items-start justify-between relative">
        {/* connecting line */}
        <motion.div
          initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
          transition={{ duration: 1.2, ease }}
          className="absolute top-7 left-[10%] right-[10%] h-px origin-left"
          style={{ background: 'linear-gradient(90deg,#f472b6,#818cf8,#fbbf24,#22d3ee,#34d399)' }}
        />
        {STAGES.map((s, i) => {
          const Icon = s.icon
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.15, ease }}
              className="relative z-10 flex flex-col items-center text-center w-1/5 px-2"
            >
              <motion.div
                initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.15 + i * 0.15 }}
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: `${s.color}18`, border: `1px solid ${s.color}40` }}
              >
                <Icon size={22} style={{ color: s.color }} />
              </motion.div>
              <p className="font-semibold text-sm text-[var(--text-primary)]">{s.label}</p>
              <p className="text-xs text-[var(--text-muted)] mt-1">{s.desc}</p>
            </motion.div>
          )
        })}
      </div>

      {/* Mobile: vertical flow */}
      <div className="md:hidden flex flex-col gap-4 relative">
        <div className="absolute left-7 top-4 bottom-4 w-px" style={{ background: 'linear-gradient(180deg,#f472b6,#818cf8,#fbbf24,#22d3ee,#34d399)' }} />
        {STAGES.map((s, i) => {
          const Icon = s.icon
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease }}
              className="relative z-10 flex items-center gap-4"
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                style={{ background: `${s.color}18`, border: `1px solid ${s.color}40` }}>
                <Icon size={22} style={{ color: s.color }} />
              </div>
              <div>
                <p className="font-semibold text-sm text-[var(--text-primary)]">{s.label}</p>
                <p className="text-xs text-[var(--text-muted)]">{s.desc}</p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

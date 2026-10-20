'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Compass, TrendingUp, Cpu, Bot, Award, Lightbulb, Wrench, Mic, Zap, LucideIcon } from 'lucide-react'
import { CERTIFICATES } from '@/data/profile'

const CATEGORY_COLORS: Record<string, string> = {
  leadership: '#818cf8',
  technical: '#22d3ee',
  experience: '#34d399',
}

const CERT_ICONS: Record<string, LucideIcon> = {
  compass: Compass,
  'trending-up': TrendingUp,
  cpu: Cpu,
  bot: Bot,
  award: Award,
  lightbulb: Lightbulb,
  wrench: Wrench,
  mic: Mic,
  zap: Zap,
}

export default function Certificates() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="certificates" ref={ref} className="section-pad"
      style={{ background: 'linear-gradient(180deg, transparent, color-mix(in srgb, var(--cyan) 3%, transparent) 50%, transparent)' }}>
      <div className="container-wide">
        <motion.p
          initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="eyebrow"
        >
          Certificates & Achievements
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="section-title mb-12"
        >
          Recognized <span className="text-gradient">contributions</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATES.map((cert, i) => {
            const color = CATEGORY_COLORS[cert.category] ?? '#818cf8'
            const Icon = CERT_ICONS[cert.icon] ?? Award
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl p-6 glass group hover:border-[var(--border-strong)] transition-colors duration-300 flex flex-col gap-4"
              >
                <div className="flex items-start justify-between">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${color}12`, border: `1px solid ${color}25` }}>
                    <Icon size={19} style={{ color }} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] px-2 py-0.5 rounded-full font-medium capitalize"
                      style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}>
                      {cert.category}
                    </span>
                    <span className="text-xs font-mono text-[var(--text-muted)]">{cert.year}</span>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-[15px] text-[var(--text-primary)] leading-snug mb-1">{cert.title}</h3>
                  <p className="text-xs font-medium mb-2.5" style={{ color }}>{cert.issuer}</p>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">{cert.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

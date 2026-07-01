'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, GraduationCap, School } from 'lucide-react'
import { EDUCATION } from '@/data/profile'

const ICONS: Record<string, typeof GraduationCap> = {
  university: GraduationCap,
  school: School,
}

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-12%' })

  return (
    <section id="education" ref={ref} className="section-pad">
      <div className="container-wide">
        <motion.p
          initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs tracking-widest uppercase text-[var(--indigo)] mb-4"
        >
          Education
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-bold mb-12 leading-tight"
          style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
        >
          Where I <span className="text-gradient">studied</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6">
          {EDUCATION.map((edu, i) => {
            const Icon = ICONS[edu.iconType] ?? GraduationCap
            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl p-7 glass flex flex-col gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{
                      background: i === 0 ? 'color-mix(in srgb, var(--cyan) 14%, transparent)' : 'var(--glass-bg)',
                      border: `1px solid ${i === 0 ? 'color-mix(in srgb, var(--cyan) 28%, transparent)' : 'var(--border-strong)'}`,
                    }}>
                    <Icon size={24} style={{ color: i === 0 ? 'var(--cyan)' : 'var(--text-secondary)' }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-base text-[var(--text-primary)] leading-snug">{edu.institution}</h3>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">{edu.degree}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-[var(--text-muted)]">
                      <span>{edu.period}</span>
                      <span className="flex items-center gap-1"><MapPin size={11} /> {edu.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap pt-4 border-t border-[var(--border)]">
                  {edu.skills.map((s) => (
                    <span key={s} className="text-xs text-[var(--text-secondary)] bg-[var(--glass-bg)] border border-[var(--border)] rounded-md px-2 py-0.5 font-mono">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

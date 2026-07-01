'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight, MapPin, Circle, Code2, Rocket, Camera, Briefcase } from 'lucide-react'
import { EXPERIENCE } from '@/data/profile'

const ICONS: Record<string, typeof Code2> = {
  code: Code2,
  entrepreneurship: Rocket,
  photography: Camera,
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-12%' })

  return (
    <section id="experience" ref={ref} className="section-pad"
      style={{ background: 'linear-gradient(180deg, transparent, color-mix(in srgb, var(--indigo) 4%, transparent) 50%, transparent)' }}>
      <div className="container-wide">
        <div className="grid lg:grid-cols-[minmax(240px,320px)_1fr] gap-12 lg:gap-20">
          {/* Sticky header column */}
          <div className="lg:sticky lg:top-28 h-fit">
            <motion.p
              initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="font-mono text-xs tracking-widest uppercase text-[var(--indigo)] mb-4"
            >
              Experience
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-bold leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
            >
              Where I&apos;ve been <span className="text-gradient">building</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="text-sm text-[var(--text-muted)] mt-4 leading-relaxed hidden lg:block"
            >
              From shipping production code to leading student communities.
            </motion.p>
          </div>

          {/* Timeline column */}
          <div className="relative">
            <div className="absolute left-[27px] top-10 bottom-10 w-px bg-gradient-to-b from-[var(--indigo)] via-[var(--border-strong)] to-transparent" />

            {EXPERIENCE.map((exp, i) => {
              const Icon = ICONS[exp.iconType] ?? Briefcase
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="flex gap-5 pb-12 last:pb-0"
                >
                  {/* Icon node */}
                  <div className="shrink-0 relative z-10">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                      style={{
                        background: exp.current ? 'linear-gradient(135deg,#818cf8,#22d3ee)' : 'var(--glass-bg)',
                        border: `1px solid ${exp.current ? 'transparent' : 'var(--border-strong)'}`,
                      }}>
                      <Icon size={22} style={{ color: exp.current ? '#fff' : 'var(--indigo)' }} />
                    </div>
                  </div>

                  {/* Card */}
                  <div className="flex-1 rounded-2xl p-6 glass">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                      <div>
                        <h3 className="font-bold text-lg text-[var(--text-primary)]">{exp.role}</h3>
                        <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                          <span className="text-sm font-medium text-[var(--indigo)]">{exp.company}</span>
                          {exp.companyUrl && (
                            <a href={exp.companyUrl} target="_blank" rel="noreferrer" data-cursor
                              className="text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors">
                              <ArrowUpRight size={13} />
                            </a>
                          )}
                          <span className="text-xs text-[var(--text-muted)]">· {exp.type}</span>
                        </div>
                      </div>
                      <div className="sm:text-right shrink-0">
                        {exp.current && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20 mb-1">
                            <Circle size={5} className="text-green-400 fill-green-400" />
                            <span className="text-[10px] text-green-400">Active</span>
                          </span>
                        )}
                        <p className="text-xs text-[var(--text-muted)]">{exp.period} · {exp.duration}</p>
                        <p className="text-xs text-[var(--text-muted)] flex items-center gap-1 sm:justify-end mt-0.5">
                          <MapPin size={10} /> {exp.location} · {exp.workType}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {exp.bullets.map((b, bi) => (
                        <li key={bi} className="flex gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--indigo)] shrink-0 opacity-60" />
                          {b}
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center gap-2 flex-wrap pt-3 border-t border-[var(--border)]">
                      {exp.skills.map((s) => (
                        <span key={s} className="text-xs text-[var(--text-secondary)] bg-[var(--glass-bg)] border border-[var(--border)] rounded-md px-2 py-0.5 font-mono">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

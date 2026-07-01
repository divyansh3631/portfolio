'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight, BookOpen, FlaskConical } from 'lucide-react'
import { RESEARCH } from '@/data/profile'

export default function Research() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="research" ref={ref} className="section-pad">
      <div className="container-wide">
        <motion.p
          initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs tracking-widest uppercase text-[var(--indigo)] mb-4"
        >
          Research
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-bold mb-4 leading-tight"
          style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
        >
          Papers & <span className="text-gradient">presentations</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.25 }}
          className="text-sm text-[var(--text-muted)] mb-12 max-w-2xl"
        >
          One peer-reviewed IEEE publication, plus a conference presentation at IIT Roorkee.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-6">
          {RESEARCH.map((paper, i) => {
            const isPublished = paper.status === 'Published'
            return (
              <motion.article
                key={paper.id}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl p-7 glass relative overflow-hidden flex flex-col"
              >
                <div className="absolute top-0 left-0 w-full h-px" style={{ background: `linear-gradient(90deg, ${paper.accent}, transparent)` }} />

                <div className="flex items-start justify-between gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${paper.accent}15`, border: `1px solid ${paper.accent}30` }}>
                    {isPublished ? <FlaskConical size={18} style={{ color: paper.accent }} /> : <BookOpen size={18} style={{ color: paper.accent }} />}
                  </div>
                  {/* Honest status badge */}
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-full"
                    style={isPublished
                      ? { background: 'rgba(52,211,153,0.12)', color: '#34d399', border: '1px solid rgba(52,211,153,0.25)' }
                      : { background: 'rgba(148,163,184,0.12)', color: 'var(--text-secondary)', border: '1px solid var(--border-strong)' }}>
                    {isPublished ? '✓ IEEE Published' : 'Presented'}
                  </span>
                </div>

                <h3 className="font-bold text-[var(--text-primary)] leading-tight mb-2">{paper.title}</h3>
                <p className="text-sm font-medium" style={{ color: paper.accent }}>{paper.conference}</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5 mb-4">{paper.venue} · {paper.year}</p>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 flex-1">{paper.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {paper.areas.map((a) => (
                    <span key={a} className="px-2.5 py-1 rounded-full text-[11px] text-[var(--text-muted)] bg-[var(--glass-bg)] border border-[var(--border)]">
                      {a}
                    </span>
                  ))}
                </div>

                {paper.link ? (
                  <a href={paper.link} target="_blank" rel="noreferrer" data-cursor
                    className="inline-flex items-center gap-1.5 text-sm font-medium hover:opacity-80 transition-opacity w-fit"
                    style={{ color: paper.accent }}>
                    View on IEEE Xplore
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="text-xs text-[var(--text-muted)] italic">Presented at conference · not yet published</span>
                )}
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

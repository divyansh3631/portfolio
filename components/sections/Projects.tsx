'use client'
import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Github, ArrowRight, Building2, Calendar, X } from 'lucide-react'
import { PROJECTS } from '@/data/profile'

const FILTERS = [
  { key: 'all', label: 'All Projects' },
  { key: 'ml', label: 'AI / ML' },
  { key: 'software', label: 'Software' },
] as const

type Filter = 'all' | 'ml' | 'software'
type Project = typeof PROJECTS[0]

function ProjectCard({ p, inView, delay, onOpen }: { p: Project; inView: boolean; delay: number; onOpen: () => void }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl overflow-hidden glass flex flex-col group"
    >
      <div className="h-px w-full" style={{ background: `linear-gradient(90deg, ${p.accent}, transparent)` }} />

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-mono px-2 py-0.5 rounded-full"
            style={{ background: `${p.accent}15`, color: p.accent, border: `1px solid ${p.accent}30` }}>
            {p.domain === 'ml' ? 'AI / ML' : 'Software'}
          </span>
          <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
            <Calendar size={10} />
            {p.period}
          </span>
        </div>

        <h3 className="font-bold text-lg text-[var(--text-primary)] leading-tight">{p.title}</h3>
        <p className="text-xs text-[var(--text-muted)] mt-0.5 mb-3">{p.subtitle}</p>

        {p.association && (
          <div className="flex items-center gap-1.5 mb-3 text-xs text-[var(--text-muted)]">
            <Building2 size={11} />
            {p.association}
          </div>
        )}

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 flex-1">{p.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {p.stack.slice(0, 5).map((s) => (
            <span key={s} className="px-2 py-0.5 rounded text-[11px] font-mono text-[var(--text-muted)] bg-[var(--glass-bg)] border border-[var(--border)]">
              {s}
            </span>
          ))}
          {p.stack.length > 5 && (
            <span className="px-2 py-0.5 rounded text-[11px] font-mono text-[var(--text-muted)]">+{p.stack.length - 5}</span>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
          <div className="flex gap-3">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" data-cursor
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1 text-xs transition-colors hover:opacity-80"
                style={{ color: p.accent }}>
                {l.type === 'github' ? <Github size={12} /> : <ArrowUpRight size={12} />}
                {l.label}
              </a>
            ))}
          </div>
          <button onClick={onOpen} data-cursor
            className="flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
            Details <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </motion.article>
  )
}

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
      data-lenis-prevent
    >
      {/* Blurred backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl glass-strong shadow-2xl"
        data-lenis-prevent
      >
        {/* Accent header */}
        <div className="h-1.5 w-full sticky top-0" style={{ background: `linear-gradient(90deg, ${p.accent}, transparent)` }} />

        {/* Close */}
        <button onClick={onClose} data-cursor
          className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center bg-[var(--glass-bg)] border border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors z-10">
          <X size={16} />
        </button>

        <div className="p-8 sm:p-10">
          {/* Head */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-mono px-2.5 py-1 rounded-full"
              style={{ background: `${p.accent}15`, color: p.accent, border: `1px solid ${p.accent}30` }}>
              {p.domain === 'ml' ? 'AI / ML' : 'Software'}
            </span>
            <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
              <Calendar size={11} /> {p.period}
            </span>
          </div>

          <h2 className="font-bold text-2xl sm:text-3xl text-[var(--text-primary)] leading-tight">{p.title}</h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">{p.subtitle}</p>
          {p.association && (
            <div className="flex items-center gap-1.5 mt-3 text-xs text-[var(--text-muted)]">
              <Building2 size={12} /> {p.association}
            </div>
          )}

          <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed mt-6">{p.description}</p>

          {/* Detailed bullets */}
          <div className="mt-6">
            <p className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-3">Highlights</p>
            <ul className="space-y-3">
              {p.longDescription.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  className="flex gap-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: p.accent }} />
                  {point}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Stack */}
          <div className="mt-6">
            <p className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-3">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="px-2.5 py-1 rounded-lg text-xs font-mono text-[var(--text-secondary)] bg-[var(--glass-bg)] border border-[var(--border-strong)]">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          {p.links.length > 0 && (
            <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-[var(--border)]">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" data-cursor
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-opacity hover:opacity-80"
                  style={l.type === 'github'
                    ? { background: 'var(--glass-bg)', color: 'var(--text-primary)', border: '1px solid var(--border-strong)' }
                    : { background: 'linear-gradient(135deg,#818cf8,#22d3ee)', color: '#fff' }}>
                  {l.type === 'github' ? <Github size={15} /> : <ArrowUpRight size={15} />}
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [filter, setFilter] = useState<Filter>('all')
  const [active, setActive] = useState<Project | null>(null)

  const shown = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.domain === filter)

  return (
    <section id="projects" ref={ref} className="section-pad">
      <div className="container-wide">
        <motion.p
          initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs tracking-widest uppercase text-[var(--indigo)] mb-4"
        >
          Projects
        </motion.p>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-bold leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
          >
            Things I&apos;ve <span className="text-gradient">built</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex gap-2 flex-wrap"
          >
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium transition-all"
                style={{
                  background: filter === f.key ? 'linear-gradient(135deg,#818cf8,#22d3ee)' : 'var(--glass-bg)',
                  color: filter === f.key ? '#fff' : 'var(--text-secondary)',
                  border: `1px solid ${filter === f.key ? 'transparent' : 'var(--border)'}`,
                }}
              >
                {f.label}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <ProjectCard key={p.id} p={p} inView={inView} delay={i * 0.07} onOpen={() => setActive(p)} />
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex justify-center mt-12"
        >
          <a href="https://github.com/divyansh3631?tab=repositories" target="_blank" rel="noreferrer" data-cursor
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-[var(--text-secondary)] border border-[var(--border-strong)] hover:border-[var(--indigo)] hover:bg-[var(--glass-bg)] transition-all">
            <Github size={16} />
            View all repositories on GitHub
            <ArrowUpRight size={14} />
          </a>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {active && <ProjectModal p={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}

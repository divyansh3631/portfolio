'use client'
import { motion } from 'framer-motion'
import { ArrowLeft, Code2, BrainCircuit, Palette, Compass, Sparkles, Infinity as InfinityIcon, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const PILLARS = [
  { icon: Code2, title: 'Software Engineering', desc: 'Clean architecture and scalable systems that hold up in production, not just in demos.', color: '#818cf8' },
  { icon: BrainCircuit, title: 'Artificial Intelligence', desc: 'Applied ML and intelligent systems that turn data into real, usable outcomes.', color: '#22d3ee' },
  { icon: Palette, title: 'Thoughtful Design', desc: 'Products that feel effortless, where the technology disappears and the value remains.', color: '#a78bfa' },
]

const VALUES = [
  { icon: Compass, label: 'Curiosity', desc: 'Asking better questions before writing better code.' },
  { icon: InfinityIcon, label: 'Continuous Learning', desc: 'Every project is a chance to grow past the last one.' },
  { icon: Sparkles, label: 'Lasting Impact', desc: 'Building things that still matter long after launch.' },
]

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number]

export default function Vision() {
  return (
    <section className="relative min-h-screen section-pad overflow-hidden">
      <div className="container-mid relative z-10 pt-16">
        {/* Back link */}
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors mb-16" data-cursor>
          <ArrowLeft size={14} />
          Back to portfolio
        </Link>

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="eyebrow"
        >
          Vision &amp; Philosophy
        </motion.p>

        {/* Hero statement — the strongest line, oversized */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease }}
          className="font-bold tracking-tight leading-[1.08] max-w-4xl"
          style={{ fontSize: 'clamp(2.25rem, 5.5vw, 4.5rem)' }}
        >
          The best technology isn&apos;t built to <span className="text-[var(--text-muted)]">impress.</span>
          {' '}It&apos;s built to <span className="text-gradient">improve lives.</span>
        </motion.h1>

        {/* Supporting narrative */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 space-y-5 max-w-2xl"
        >
          <p className="text-[var(--text-secondary)] leading-relaxed" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.2rem)' }}>
            My vision is to create intelligent, scalable products that solve meaningful problems, combining
            <span className="text-[var(--text-primary)]"> software engineering</span>,
            <span className="text-[var(--text-primary)]"> artificial intelligence</span>, and
            <span className="text-[var(--text-primary)]"> thoughtful design</span>.
          </p>
          <p className="text-[var(--text-secondary)] leading-relaxed" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.2rem)' }}>
            Every project I build is driven by curiosity, continuous learning, and the ambition to create
            technology that leaves a lasting impact.
          </p>
        </motion.div>

        {/* Pillars */}
        <div className="mt-20">
          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-6"
          >
            Where it comes together
          </motion.p>
          <div className="grid md:grid-cols-3 gap-5">
            {PILLARS.map((p, i) => {
              const Icon = p.icon
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease }}
                  className="rounded-2xl p-7 glass group hover:border-[var(--border-strong)] transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: `${p.color}12`, border: `1px solid ${p.color}25` }}>
                    <Icon size={22} style={{ color: p.color }} />
                  </div>
                  <h3 className="font-bold text-lg text-[var(--text-primary)] mb-2">{p.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{p.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Values */}
        <div className="mt-20">
          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-6"
          >
            What drives me
          </motion.p>
          <div className="grid sm:grid-cols-3 gap-5">
            {VALUES.map((v, i) => {
              const Icon = v.icon
              return (
                <motion.div
                  key={v.label}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 bg-[var(--glass-bg)] border border-[var(--border-strong)]">
                    <Icon size={17} className="text-[var(--indigo)]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[var(--text-primary)] text-sm mb-1">{v.label}</h4>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{v.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="mt-24 rounded-3xl p-10 sm:p-14 glass text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px" style={{ background: 'linear-gradient(90deg, transparent, var(--indigo), transparent)' }} />
          <h2 className="font-bold leading-tight mb-4" style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)' }}>
            Let&apos;s build something that <span className="text-gradient">matters</span>.
          </h2>
          <p className="text-[var(--text-secondary)] max-w-md mx-auto mb-8 leading-relaxed">
            If you&apos;re working on a problem worth solving, I&apos;d love to hear about it.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="mailto:divyansh3631@gmail.com" data-cursor
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white transition-opacity hover:opacity-80"
              style={{ background: 'linear-gradient(135deg,#818cf8,#22d3ee)' }}>
              Get in touch
            </a>
            <Link href="/#projects" data-cursor
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-[var(--text-secondary)] border border-[var(--border-strong)] hover:border-[var(--indigo)] hover:bg-[var(--glass-bg)] transition-all">
              See my work <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

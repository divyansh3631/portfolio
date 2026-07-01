'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowDown, Sparkles } from 'lucide-react'

const TITLE_WORDS = ['Software', 'Engineer.']

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } },
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const rawY = useTransform(scrollYProgress, [0, 1], [0, 100])
  const y = useSpring(rawY, { stiffness: 100, damping: 30 })
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background is provided globally by <AnimatedBackground /> */}

      <motion.div style={{ y, opacity }} className="relative z-10 container-wide flex flex-col items-center text-center">
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col items-center gap-6">

          {/* Eyebrow */}
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border border-white/[0.08] bg-white/[0.03] text-[var(--text-secondary)]">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Available for opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.div variants={item} className="space-y-1">
            <h1 className="font-bold tracking-tight leading-none" style={{ fontSize: 'clamp(2.75rem, 10vw, 8rem)' }}>
              <span className="text-[var(--text-primary)]">Divyansh </span>
              <span className="text-gradient">Sharma</span>
            </h1>
          </motion.div>

          {/* Title */}
          <motion.div variants={item} className="flex flex-wrap justify-center items-center gap-2">
            {TITLE_WORDS.map((w) => (
              <span key={w} className="font-semibold text-[var(--text-secondary)]" style={{ fontSize: 'clamp(1.2rem, 3vw, 2rem)' }}>
                {w}
              </span>
            ))}
          </motion.div>

          {/* Tagline */}
          <motion.p variants={item} className="max-w-xl text-[var(--text-secondary)] leading-relaxed" style={{ fontSize: 'clamp(0.95rem, 2vw, 1.15rem)' }}>
            Building scalable software, backend systems, and AI-powered solutions.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 rounded-full font-medium text-sm text-white transition-transform hover:scale-105 active:scale-95"
              style={{ background: 'linear-gradient(135deg,#818cf8,#22d3ee)' }}
            >
              View Work
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 rounded-full font-medium text-sm text-[var(--text-secondary)] border border-white/[0.1] hover:border-white/20 transition-all hover:bg-white/[0.03]"
            >
              Get in touch
            </button>
          </motion.div>

          {/* Socials */}
          <motion.div variants={item} className="flex items-center gap-5">
            {[
              { href: 'https://github.com/divyansh3631', icon: Github, label: 'GitHub' },
              { href: 'https://www.linkedin.com/in/divyansh-sharma-8b1321136/', icon: Linkedin, label: 'LinkedIn' },
              { href: 'mailto:divyansh3631@gmail.com', icon: Mail, label: 'Email' },
            ].map(({ href, icon: Icon, label }) => (
              <a key={href} href={href} target="_blank" rel="noreferrer" aria-label={label}
                className="w-9 h-9 rounded-full border border-white/[0.08] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-white/20 transition-all hover:bg-white/[0.04]">
                <Icon size={15} />
              </a>
            ))}
          </motion.div>

          {/* Cmd hint — desktop only (no keyboard shortcut on mobile) */}
          <motion.div variants={item} className="hidden sm:block">
            <button
              onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }))}
              className="flex items-center gap-2 text-xs text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors"
            >
              <Sparkles size={12} />
              Press <kbd className="font-mono bg-white/[0.05] border border-white/[0.08] rounded px-1.5">Ctrl+K</kbd> to navigate
            </button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={16} className="text-[var(--text-muted)]" />
        </motion.div>
      </motion.div>
    </section>
  )
}

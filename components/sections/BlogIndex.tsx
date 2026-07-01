'use client'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Rss, Lock } from 'lucide-react'
import Link from 'next/link'
import { POSTS } from '@/data/blog'

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number]

export default function BlogIndex() {
  const published = POSTS.filter((p) => p.status === 'published')
  const drafts = POSTS.filter((p) => p.status === 'draft')

  return (
    <section className="relative min-h-screen section-pad overflow-hidden">
      <div className="container-mid relative z-10 pt-16">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors mb-14" data-cursor>
          <ArrowLeft size={14} />
          Back to portfolio
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border border-[var(--border)] bg-[var(--glass-bg)] text-[var(--text-secondary)] mb-6">
            <Rss size={12} className="text-[var(--indigo)]" />
            Engineering principles
          </div>

          <h1 className="font-bold mb-4 leading-[1.05] tracking-tight" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
            Not articles. <span className="text-gradient">Principles</span>.
          </h1>
          <p className="text-[var(--text-secondary)] mb-16 max-w-2xl leading-relaxed" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.15rem)' }}>
            A growing collection of the ideas that shape how I build software. Opinionated, personal, and drawn from real projects. Less &quot;how-to&quot;, more &quot;how I think&quot;.
          </p>
        </motion.div>

        {/* Published — featured */}
        <div className="space-y-5 mb-16">
          {published.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease }}
            >
              <Link href={`/blog/${post.slug}`} data-cursor
                className="group block rounded-3xl p-8 sm:p-10 glass hover:border-[var(--border-strong)] transition-colors relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-px" style={{ background: `linear-gradient(90deg, ${post.accent}, transparent)` }} />
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full"
                    style={{ background: `${post.accent}15`, color: post.accent, border: `1px solid ${post.accent}30` }}>
                    {post.principle}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">{post.date} · {post.readTime}</span>
                  <span className="ml-auto text-[10px] font-mono uppercase tracking-widest text-green-400">Latest</span>
                </div>
                <h2 className="font-bold text-2xl sm:text-3xl text-[var(--text-primary)] leading-tight mb-3 group-hover:text-gradient transition-all">
                  {post.title}
                </h2>
                <p className="text-[var(--text-secondary)] leading-relaxed max-w-2xl mb-6">{post.excerpt}</p>
                <span className="inline-flex items-center gap-2 text-sm font-medium" style={{ color: post.accent }}>
                  Read the post
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Drafts — the queue */}
        <p className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-6">In the queue</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {drafts.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 0.7, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
              className="rounded-2xl p-6 glass flex flex-col gap-3 cursor-not-allowed"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ background: `${post.accent}12`, color: post.accent }}>
                  {post.principle}
                </span>
                <Lock size={11} className="text-[var(--text-muted)] ml-auto" />
              </div>
              <h3 className="font-semibold text-[var(--text-primary)] leading-snug">{post.title}</h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{post.excerpt}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          className="text-xs text-[var(--text-muted)] mt-14 text-center"
        >
          Want a heads-up when the next one drops? <a href="mailto:divyansh3631@gmail.com?subject=Blog updates" className="text-[var(--indigo)] hover:underline" data-cursor>divyansh3631@gmail.com</a>
        </motion.p>
      </div>
    </section>
  )
}

'use client'
import { Fragment } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, FolderPlus, Code2, GitBranch, X, Users, HelpCircle, Minimize2, Target as TargetIcon } from 'lucide-react'
import Link from 'next/link'
import DesignThinkingFlow from '@/components/blog/DesignThinkingFlow'
import { getPost } from '@/data/blog'

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number]
const meta = getPost('why-i-never-start-coding-first')!

const OLD_STEPS = [
  { icon: Code2, label: 'Open VS Code' },
  { icon: FolderPlus, label: 'Create a new repo' },
  { icon: GitBranch, label: 'Start writing code' },
]

const QUESTIONS = [
  { icon: Users, q: 'Who am I building this for?' },
  { icon: TargetIcon, q: 'What problem am I actually solving?' },
  { icon: Minimize2, q: 'Is there a simpler solution?' },
  { icon: HelpCircle, q: "How will I know if I've succeeded?" },
]

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.6, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export default function WhyINeverStartCodingFirst() {
  return (
    <article className="relative min-h-screen section-pad overflow-hidden">
      <div className="container-narrow relative z-10 pt-16" style={{ maxWidth: 760 }}>
        {/* Back */}
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors mb-12" data-cursor>
          <ArrowLeft size={14} />
          All posts
        </Link>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
          <div className="flex items-center gap-3 mb-5">
            <span className="text-xs font-medium px-2.5 py-1 rounded-full"
              style={{ background: `${meta.accent}15`, color: meta.accent, border: `1px solid ${meta.accent}30` }}>
              {meta.principle}
            </span>
            <span className="text-xs text-[var(--text-muted)]">{meta.date} · {meta.readTime}</span>
          </div>
          <h1 className="font-bold leading-[1.08] tracking-tight mb-6" style={{ fontSize: 'clamp(2.25rem, 5vw, 3.6rem)' }}>
            Why I Never Start <span className="text-gradient">Coding First</span>
          </h1>
        </motion.div>

        {/* Body */}
        <div className="space-y-6 text-[var(--text-secondary)] leading-[1.8]" style={{ fontSize: '1.075rem' }}>
          <Reveal>
            <p>When I first started building projects, my instinct was simple. An idea would show up, and within thirty seconds I&apos;d have an editor open and a blank file in front of me. To me, building <em>was</em> typing. The faster I started writing code, the more productive I felt.</p>
          </Reveal>

          <Reveal>
            <p>It took me a while, and a few half-finished projects, to notice the pattern. I&apos;d build something that technically worked, ship it, and then quietly realize nobody actually needed the thing I&apos;d made. The code was fine. The <em>problem</em> was that I had never really defined the problem.</p>
          </Reveal>

          {/* Old process illustration */}
          <Reveal delay={0.05}>
            <div className="my-8 rounded-3xl p-8 glass">
              <p className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-6">The old instinct</p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-2.5">
                {OLD_STEPS.map((s, i) => {
                  const Icon = s.icon
                  return (
                    <Fragment key={s.label}>
                      <div className="flex items-center justify-center gap-2.5 rounded-xl px-4 h-14 bg-[var(--glass-bg)] border border-[var(--border)] w-full sm:flex-1 opacity-70">
                        <Icon size={16} className="text-[var(--text-muted)] shrink-0" />
                        <span className="text-sm text-[var(--text-secondary)] line-through decoration-[#f87171]/70 whitespace-nowrap">{s.label}</span>
                      </div>
                      {i < OLD_STEPS.length - 1 && (
                        <span className="text-[var(--text-muted)] shrink-0 self-center rotate-90 sm:rotate-0">→</span>
                      )}
                    </Fragment>
                  )
                })}
              </div>
              <p className="text-xs text-[#f87171] mt-6 flex items-center gap-1.5">
                <X size={13} /> I was solving the wrong problem.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <p>Opening the editor first meant I was optimizing the <em>implementation</em> before I understood the <em>problem</em>. I was choosing databases before I knew what data mattered, and designing screens before I knew who was looking at them. It felt like progress, but I was really just moving fast in a direction I hadn&apos;t checked.</p>
          </Reveal>

          <Reveal>
            <p>So I borrowed a process from design. It&apos;s the same five-step loop that product teams use to make sure they&apos;re building the right thing before they build it well. It looks slow on paper. In practice, it&apos;s the thing that stops me from wasting weeks.</p>
          </Reveal>

          {/* Design thinking diagram */}
          <DesignThinkingFlow />

          <Reveal>
            <p>Each stage answers a different question. <strong className="text-[var(--text-primary)] font-semibold">Empathize</strong> is about sitting with the person who has the problem instead of assuming I already understand it. <strong className="text-[var(--text-primary)] font-semibold">Define</strong> turns that messy understanding into one sharp sentence. <strong className="text-[var(--text-primary)] font-semibold">Ideate</strong> is where I deliberately look for the <em>simplest</em> solution, not the most impressive one. <strong className="text-[var(--text-primary)] font-semibold">Prototype</strong> is the smallest version I can put in front of someone. And <strong className="text-[var(--text-primary)] font-semibold">Test</strong> tells me whether any of my assumptions survived contact with reality. They usually don&apos;t, and that&apos;s the point.</p>
          </Reveal>

          <Reveal>
            <p>Before writing a single line of code, I ask four questions:</p>
          </Reveal>

          {/* Questions grid */}
          <div className="grid sm:grid-cols-2 gap-3 my-6">
            {QUESTIONS.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.q}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease }}
                  className="flex items-start gap-3 rounded-2xl p-5 glass"
                >
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: 'color-mix(in srgb, var(--indigo) 12%, transparent)', border: '1px solid color-mix(in srgb, var(--indigo) 25%, transparent)' }}>
                    <Icon size={16} className="text-[var(--indigo)]" />
                  </div>
                  <p className="text-[15px] text-[var(--text-primary)] font-medium leading-snug pt-1.5">{item.q}</p>
                </motion.div>
              )
            })}
          </div>

          <Reveal>
            <p>This mindset has quietly changed the way I approach every project. When I built my <Link href="/#projects" className="text-[var(--indigo)] hover:underline" data-cursor>Solar IQ platform</Link>, the interesting engineering (the forecasting models, the IoT pipeline) only came <em>after</em> I understood what an operator actually needed to see at 7am to trust that their panels were healthy. The task tracker started as a question about how I lose track of my own work, not as a choice between React and Vue. Even this portfolio began with a simple question: what does a recruiter need to believe in ninety seconds? That came before a single component existed.</p>
          </Reveal>

          <Reveal>
            <p>The framework is almost always the last decision, not the first. By the time I&apos;m choosing one, the hard questions are already answered, so the choice becomes obvious. I know exactly what the thing has to do.</p>
          </Reveal>

          {/* Pull quote */}
          <Reveal delay={0.05}>
            <blockquote className="my-10 pl-6 border-l-2" style={{ borderColor: meta.accent }}>
              <p className="text-xl sm:text-2xl font-semibold text-[var(--text-primary)] leading-snug">
                Technology changes every year.<br />
                <span className="text-gradient">Good problem-solving doesn&apos;t.</span>
              </p>
            </blockquote>
          </Reveal>

          <Reveal>
            <p>I believe great software is rarely the result of writing <em>more</em> code. It&apos;s usually the result of understanding people better. The most valuable hour I spend on a project is often the one where my hands are nowhere near the keyboard. I&apos;m just thinking about who&apos;s on the other side of the screen and what would genuinely make their day easier.</p>
          </Reveal>

          <Reveal>
            <p>None of this means I&apos;ve stopped loving the code part. I still enjoy a clean abstraction and a fast query as much as anyone. It just means I&apos;ve learned to earn my way to the keyboard, so that when I finally start typing, I&apos;m building something worth building.</p>
          </Reveal>

          {/* Philosophy ending */}
          <Reveal delay={0.05}>
            <div className="my-12 rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, color-mix(in srgb, var(--indigo) 10%, transparent), color-mix(in srgb, var(--cyan) 8%, transparent))', border: '1px solid var(--border-strong)' }}>
              <p className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-5">My philosophy</p>
              <p className="text-2xl sm:text-3xl font-bold leading-tight mb-4">
                Code is an implementation.<br />
                <span className="text-gradient">Design thinking is the foundation.</span>
              </p>
              <p className="text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
                I want every project I build to solve a real problem before it solves a technical one.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Footer nav */}
        <Reveal>
          <div className="mt-16 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">Divyansh Sharma</p>
              <p className="text-xs text-[var(--text-muted)]">AI Engineer @ BCG · building things that matter</p>
            </div>
            <div className="flex gap-3">
              <Link href="/blog" className="px-5 py-2.5 rounded-full text-sm font-medium text-[var(--text-secondary)] border border-[var(--border-strong)] hover:border-[var(--indigo)] transition-all" data-cursor>
                More principles
              </Link>
              <a href="mailto:divyansh3631@gmail.com" className="px-5 py-2.5 rounded-full text-sm font-medium text-white transition-opacity hover:opacity-80" style={{ background: 'linear-gradient(135deg,#818cf8,#22d3ee)' }} data-cursor>
                Get in touch
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  )
}

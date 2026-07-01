'use client'
import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, GraduationCap, Building2, FileText, Sparkles, Compass, Instagram } from 'lucide-react'

const FACTS = [
  { icon: MapPin, label: 'Gurugram, India' },
  { icon: GraduationCap, label: 'B.Tech ENC · TIET \'26' },
  { icon: Building2, label: 'SWE Intern @ Infollion' },
  { icon: FileText, label: 'IEEE Published Author' },
]

const STATS = [
  { value: '40+', label: 'Production PRs' },
  { value: '1', label: 'IEEE Publication' },
  { value: '82→95%', label: 'ML Accuracy' },
  { value: '6', label: 'Shipped Projects' },
]

const BIO = [
  "I'm a final-year Electronics & Computer Engineering student building production web applications, backend services, and AI-powered systems. My work sits at the intersection of clean software architecture and data-driven engineering.",
  "At Infollion Research Services, I ship peer-reviewed production code to a live React/TypeScript enterprise platform. That includes 40+ PRs, an AI Meeting Assistant integration, an automated agreement-generation workflow, and a fix for a critical financial data-integrity bug.",
  "Outside of that, I published an IEEE paper on ML solar forecasting, presented research on sovereign AI architecture at IIT Roorkee, and built end-to-end IoT + ML systems with real-world impact.",
]

const itemAnim = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }),
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15%' })
  const [photoOk, setPhotoOk] = useState(true)

  return (
    <section id="about" ref={ref} className="section-pad">
      <div className="container-wide">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="eyebrow"
        >
          About
        </motion.p>

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
          {/* Left — photo + quick facts + stats */}
          <div className="space-y-6">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="group relative w-full aspect-square rounded-3xl overflow-hidden"
              style={{ background: 'linear-gradient(135deg, color-mix(in srgb, var(--indigo) 14%, transparent), color-mix(in srgb, var(--cyan) 10%, transparent))', border: '1px solid color-mix(in srgb, var(--indigo) 22%, transparent)' }}
              data-cursor
            >
              {photoOk ? (
                <>
                  {/* Drop your photo at public/photo.png (or .jpg — change src below) */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/photo.png"
                    alt="Divyansh Sharma"
                    onError={() => setPhotoOk(false)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[var(--text-muted)]">
                  <div className="w-20 h-20 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center">
                    <span className="text-3xl font-bold text-gradient">DS</span>
                  </div>
                  <p className="text-xs px-6 text-center">Drop your photo at<br /><code className="text-[var(--indigo)]">public/photo.png</code></p>
                </div>
              )}
            </motion.div>

            {/* Quick facts */}
            <div className="space-y-3">
              {FACTS.map((f, i) => {
                const Icon = f.icon
                return (
                  <motion.div
                    key={f.label}
                    custom={i} variants={itemAnim} initial="hidden" animate={inView ? 'show' : 'hidden'}
                    className="flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/[0.04] border border-white/[0.07]">
                      <Icon size={14} className="text-[var(--indigo)]" />
                    </div>
                    <span className="text-sm text-[var(--text-secondary)]">{f.label}</span>
                  </motion.div>
                )
              })}
            </div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 gap-3"
            >
              {STATS.map((s) => (
                <div key={s.label} className="rounded-xl p-4 glass">
                  <p className="font-bold text-2xl text-gradient">{s.value}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — bio + interests */}
          <div className="space-y-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-bold leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
            >
              Building things that <span className="text-gradient">matter</span>
            </motion.h2>

            <div className="space-y-5">
              {BIO.map((p, i) => (
                <motion.p
                  key={i}
                  custom={i} variants={itemAnim} initial="hidden" animate={inView ? 'show' : 'hidden'}
                  className="text-[var(--text-secondary)] leading-relaxed"
                  style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)' }}
                >
                  {p}
                </motion.p>
              ))}
            </div>

            {/* Interests */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="p-5 rounded-2xl glass"
            >
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={14} className="text-[var(--indigo)]" />
                <p className="text-sm font-semibold text-[var(--text-primary)]">What I&apos;m interested in</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Backend Engineering', 'AI / ML', 'System Design', 'Data Engineering', 'Generative AI', 'Distributed Systems', 'Developer Tools'].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full text-xs text-[var(--text-secondary)] bg-white/[0.04] border border-white/[0.07]">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Beyond the code */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="p-5 rounded-2xl glass"
            >
              <div className="flex items-center gap-2 mb-3">
                <Compass size={14} className="text-[var(--cyan)]" />
                <p className="text-sm font-semibold text-[var(--text-primary)]">Beyond the code</p>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                Great engineering starts with curiosity. Outside software, I recharge by exploring new places, documenting stories through a camera lens, and constantly experimenting with new technologies and creative ideas.
              </p>
              <a href="https://www.instagram.com/divyanshistic" target="_blank" rel="noreferrer" data-cursor
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--cyan)] hover:opacity-80 transition-opacity">
                <Instagram size={13} /> See my photography
              </a>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex flex-wrap gap-4"
            >
              <a href="mailto:divyansh3631@gmail.com"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white hover:opacity-80 transition-opacity"
                style={{ background: 'linear-gradient(135deg,#818cf8,#22d3ee)' }}>
                Get in touch
              </a>
              <a href="/resume.pdf" download="Divyansh_Sharma_Resume.pdf" data-cursor
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-[var(--text-secondary)] border border-[var(--border-strong)] hover:border-[var(--indigo)] hover:bg-[var(--glass-bg)] transition-all">
                <FileText size={14} />
                Download CV
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

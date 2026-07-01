'use client'
import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Github, Linkedin, Send, MapPin, Check, Loader2, AlertCircle } from 'lucide-react'

// FormSubmit.co — delivers form submissions straight to this inbox.
// No API key, no signup. The FIRST time someone submits, FormSubmit emails
// Divyansh a one-time "Activate Form" link; click it once and every submission
// after that lands in the inbox automatically.
const CONTACT_EMAIL = 'divyansh3631@gmail.com'
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`

type Status = 'idle' | 'sending' | 'success' | 'error'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const copyEmail = async () => {
    await navigator.clipboard.writeText(CONTACT_EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.email || !form.message || status === 'sending') return

    setStatus('sending')
    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `New portfolio message from ${form.name}`,
          _template: 'table',
          _honey: '', // spam honeypot
        }),
      })
      const data = await res.json()
      if (data.success === true || data.success === 'true') {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
        setTimeout(() => setStatus('idle'), 6000)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" ref={ref} className="section-pad">
      <div className="container-wide">
        <motion.p
          initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs tracking-widest uppercase text-[var(--indigo)] mb-4"
        >
          Contact
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-bold mb-6 leading-tight"
          style={{ fontSize: 'clamp(2.25rem, 4.5vw, 4rem)' }}
        >
          Let&apos;s <span className="text-gradient">work together</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[var(--text-secondary)] mb-16 max-w-2xl leading-relaxed"
          style={{ fontSize: 'clamp(1rem, 1.8vw, 1.15rem)' }}
        >
          I&apos;m open to full-time roles, internships, and interesting collaborations in software engineering, backend systems, and AI/ML. Send a message below and it lands straight in my inbox. I reply within 24 hours.
        </motion.p>

        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-8">
          {/* Left — contact options */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            <button onClick={copyEmail} data-cursor
              className="w-full flex items-center gap-4 p-5 rounded-2xl glass text-left transition-all hover:border-[var(--border-strong)] group">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: 'color-mix(in srgb, var(--indigo) 12%, transparent)', border: '1px solid color-mix(in srgb, var(--indigo) 22%, transparent)' }}>
                <Mail size={19} className="text-[var(--indigo)]" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-[var(--text-muted)] mb-0.5">Email</p>
                <p className="text-sm font-medium text-[var(--text-primary)]">divyansh3631@gmail.com</p>
              </div>
              <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                {copied ? <><Check size={12} className="text-green-400" /> Copied</> : 'Copy'}
              </span>
            </button>

            <a href="https://www.linkedin.com/in/divyansh-sharma-8b1321136/" target="_blank" rel="noreferrer" data-cursor
              className="flex items-center gap-4 p-5 rounded-2xl glass transition-all hover:border-[var(--border-strong)]">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: 'color-mix(in srgb, var(--cyan) 12%, transparent)', border: '1px solid color-mix(in srgb, var(--cyan) 22%, transparent)' }}>
                <Linkedin size={19} className="text-[var(--cyan)]" />
              </div>
              <div>
                <p className="text-xs text-[var(--text-muted)] mb-0.5">LinkedIn</p>
                <p className="text-sm font-medium text-[var(--text-primary)]">Divyansh Sharma</p>
              </div>
            </a>

            <a href="https://github.com/divyansh3631" target="_blank" rel="noreferrer" data-cursor
              className="flex items-center gap-4 p-5 rounded-2xl glass transition-all hover:border-[var(--border-strong)]">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[var(--glass-bg)] border border-[var(--border-strong)]">
                <Github size={19} className="text-[var(--text-secondary)]" />
              </div>
              <div>
                <p className="text-xs text-[var(--text-muted)] mb-0.5">GitHub</p>
                <p className="text-sm font-medium text-[var(--text-primary)]">divyansh3631</p>
              </div>
            </a>

            <div className="flex items-center gap-2 text-sm text-[var(--text-muted)] pl-1 pt-2">
              <MapPin size={13} />
              Gurugram, India · Open to remote
            </div>
          </motion.div>

          {/* Right — working form */}
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="rounded-2xl p-7 glass space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-[var(--text-muted)] mb-1.5 block">Your name</label>
                <input
                  required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Doe"
                  className="w-full bg-[var(--glass-bg)] border border-[var(--border-strong)] rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--indigo)] transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--text-muted)] mb-1.5 block">Your email</label>
                <input
                  required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@company.com"
                  className="w-full bg-[var(--glass-bg)] border border-[var(--border-strong)] rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--indigo)] transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-[var(--text-muted)] mb-1.5 block">Message</label>
              <textarea
                required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the role or project…"
                className="w-full bg-[var(--glass-bg)] border border-[var(--border-strong)] rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--indigo)] transition-colors resize-none"
              />
            </div>

            <button
              type="submit" disabled={status === 'sending'} data-cursor
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-medium text-white transition-all hover:opacity-90 disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg,#818cf8,#22d3ee)' }}
            >
              {status === 'sending' ? <><Loader2 size={15} className="animate-spin" /> Sending…</>
                : status === 'success' ? <><Check size={15} /> Message sent!</>
                : <><Send size={14} /> Send message</>}
            </button>

            {status === 'success' && (
              <p className="text-xs text-green-400 flex items-center gap-1.5"><Check size={12} /> Thanks! Your message is on its way. I&apos;ll reply within 24 hours.</p>
            )}
            {status === 'error' && (
              <p className="text-xs text-red-400 flex items-center gap-1.5"><AlertCircle size={12} /> Something went wrong. Please email me directly at {CONTACT_EMAIL}.</p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}

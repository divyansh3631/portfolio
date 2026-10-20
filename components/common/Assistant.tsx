'use client'
import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, X, Send, Loader2 } from 'lucide-react'
import { offlineAnswer } from '@/data/profile'

interface Msg { role: 'user' | 'assistant'; content: string }

const MAX_MSGS = 10

export default function Assistant() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: 'assistant', content: "Hi! I am Divyansh's assistant. Ask me about his current role at BCG, projects, technical skills, or research." },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [cooldown, setCooldown] = useState(0)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [msgs])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 200)
  }, [open])

  const startCooldown = useCallback((secs: number) => {
    setCooldown(secs)
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setCooldown((c) => {
        if (c <= 1) { clearInterval(timerRef.current); return 0 }
        return c - 1
      })
    }, 1000)
  }, [])

  async function send(override?: string) {
    const text = (override ?? input).trim()
    if (!text || loading || cooldown) return
    if (msgs.length >= MAX_MSGS + 1) {
      setMsgs((m) => [...m, { role: 'assistant', content: "We have reached the session limit. Refresh the page to start a new conversation." }])
      return
    }

    const next: Msg[] = [...msgs, { role: 'user', content: text }]
    setMsgs(next)
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: next.filter((m) => m.role !== 'assistant' || m !== next[0]) }),
      })

      if (res.status === 429) {
        setMsgs((m) => [...m, { role: 'assistant', content: 'Rate limit reached: free tier allows 15 messages per minute. Wait a moment and try again.' }])
        startCooldown(15)
      } else if (!res.ok) {
        setMsgs((m) => [...m, { role: 'assistant', content: offlineAnswer(text) }])
        startCooldown(4)
      } else {
        const data = await res.json()
        setMsgs((m) => [...m, { role: 'assistant', content: data.reply }])
        startCooldown(4)
      }
    } catch {
      setMsgs((m) => [...m, { role: 'assistant', content: offlineAnswer(text) }])
      startCooldown(4)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* FAB */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 340, damping: 28, delay: 1.2 }}
        onClick={() => setOpen((o) => !o)}
        className="fixed right-4 sm:right-6 bottom-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/20"
        style={{ background: 'linear-gradient(135deg, #818cf8, #22d3ee)' }}
        aria-label={open ? 'Close assistant' : 'Open AI assistant'}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X size={20} className="text-white" />
            </motion.span>
          ) : (
            <motion.span key="spark" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <Sparkles size={20} className="text-white" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 16 }}
            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
            style={{ originX: 1, originY: 1 }}
            className="fixed right-4 sm:right-6 bottom-24 z-50 w-[min(380px,calc(100vw-2rem))] h-[min(520px,calc(100svh-8rem))] rounded-2xl overflow-hidden flex flex-col glass-strong shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.07]">
              <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#818cf8,#22d3ee)' }}>
                <Sparkles size={13} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">Ask about Divyansh</p>
                <p className="text-[11px] text-[var(--text-muted)]">Powered by Gemini</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3" data-lenis-prevent>
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className="max-w-[85%] text-sm px-3 py-2 rounded-xl leading-relaxed"
                    style={m.role === 'user'
                      ? { background: 'linear-gradient(135deg,#818cf8,#22d3ee)', color: '#fff' }
                      : { background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }
                    }
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="px-3 py-2 rounded-xl bg-white/[0.05] border border-white/[0.07]">
                    <Loader2 size={14} className="text-[var(--indigo)] animate-spin" />
                  </div>
                </div>
              )}

              {/* Suggested prompts — only before the first user turn */}
              {msgs.length === 1 && !loading && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {['What does he do at BCG?', 'Tell me about Solar IQ', 'What are his core skills?', 'Tell me about his research'].map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="text-xs px-2.5 py-1.5 rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--indigo)] hover:text-[var(--text-primary)] transition-colors text-left"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-3 py-3 border-t border-white/[0.07]">
              <div className="flex items-center gap-2 rounded-xl px-3 py-2 bg-white/[0.04] border border-white/[0.07]">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') send() }}
                  placeholder={cooldown > 0 ? `Wait ${cooldown}s...` : 'Ask a question...'}
                  disabled={loading || cooldown > 0}
                  className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
                />
                <button
                  onClick={() => send()}
                  disabled={!input.trim() || loading || cooldown > 0}
                  className="w-7 h-7 rounded-lg flex items-center justify-center transition-opacity disabled:opacity-30"
                  style={{ background: 'linear-gradient(135deg,#818cf8,#22d3ee)' }}
                >
                  <Send size={13} className="text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

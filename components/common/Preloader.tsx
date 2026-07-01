'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAME = 'Divyansh Sharma'

export default function Preloader() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    // Lock scroll while the intro plays
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => {
      setDone(true)
      document.body.style.overflow = ''
    }, 2400)
    return () => { clearTimeout(t); document.body.style.overflow = '' }
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
          style={{ background: 'var(--bg-0)' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Ambient glow behind */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 400, height: 400,
              background: 'radial-gradient(circle, color-mix(in srgb, var(--indigo) 45%, transparent), transparent 70%)',
              filter: 'blur(80px)',
            }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 0.6, 0.4], scale: [0.6, 1.1, 1] }}
            transition={{ duration: 2, ease: 'easeOut' }}
          />

          {/* Photo reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, filter: 'blur(12px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-28 h-28 rounded-full overflow-hidden mb-7"
            style={{ border: '2px solid transparent', background: 'linear-gradient(var(--bg-0),var(--bg-0)) padding-box, linear-gradient(135deg,#818cf8,#22d3ee) border-box' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photo.png" alt="Divyansh Sharma" className="w-full h-full object-cover" />
          </motion.div>

          {/* Name — letters rise in */}
          <div className="flex overflow-hidden mb-4" aria-label={NAME}>
            {NAME.split('').map((ch, i) => (
              <motion.span
                key={i}
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.035, ease: [0.16, 1, 0.3, 1] }}
                className="text-2xl sm:text-3xl font-bold"
                style={{ whiteSpace: 'pre' }}
              >
                {ch === ' ' ? ' ' : ch}
              </motion.span>
            ))}
          </div>

          {/* Progress line */}
          <motion.div
            className="h-px w-40 overflow-hidden rounded-full"
            style={{ background: 'var(--border-strong)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <motion.div
              className="h-full"
              style={{ background: 'linear-gradient(90deg,#818cf8,#22d3ee)' }}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.4, delay: 0.9, ease: 'easeInOut' }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
            className="mt-4 text-xs font-mono text-[var(--text-muted)] tracking-widest uppercase"
          >
            Software Engineer
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

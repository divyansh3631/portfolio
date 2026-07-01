'use client'
import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'

export default function ThemeToggle({ bare = false }: { bare?: boolean }) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const isDark = theme !== 'light'

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label="Toggle theme"
      className={
        bare
          ? 'w-full h-full flex items-center justify-center relative overflow-hidden'
          : 'w-9 h-9 rounded-full flex items-center justify-center border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors relative overflow-hidden'
      }
      style={bare ? undefined : { background: 'var(--glass-bg)' }}
    >
      {mounted && (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? 'moon' : 'sun'}
            initial={{ y: 12, opacity: 0, rotate: -30 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: -12, opacity: 0, rotate: 30 }}
            transition={{ duration: 0.2 }}
            className="absolute"
          >
            {isDark
              ? <Moon size={15} className="text-[var(--indigo)]" />
              : <Sun size={15} className="text-[var(--cyan)]" />}
          </motion.span>
        </AnimatePresence>
      )}
    </button>
  )
}

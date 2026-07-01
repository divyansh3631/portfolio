'use client'
import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname, useRouter } from 'next/navigation'
import { Search, ArrowRight, Github, Linkedin, Mail, FileText, Home, User, Briefcase, Code2, FlaskConical, Phone, Sparkles, BookOpen } from 'lucide-react'

type Cmd = {
  id: string
  label: string
  icon: typeof Home
  section?: string        // scroll target on the home page
  href?: string           // internal route
  external?: string       // external / mailto
  download?: string       // file to download
}

const COMMANDS: Cmd[] = [
  { id: 'home', label: 'Go to Home', icon: Home, section: 'hero' },
  { id: 'about', label: 'About Me', icon: User, section: 'about' },
  { id: 'exp', label: 'Experience', icon: Briefcase, section: 'experience' },
  { id: 'projects', label: 'Projects', icon: Code2, section: 'projects' },
  { id: 'research', label: 'Research & Publications', icon: FlaskConical, section: 'research' },
  { id: 'contact', label: 'Contact', icon: Phone, section: 'contact' },
  { id: 'vision', label: 'Vision page', icon: Sparkles, href: '/vision' },
  { id: 'blog', label: 'Blog', icon: BookOpen, href: '/blog' },
  { id: 'github', label: 'GitHub · divyansh3631', icon: Github, external: 'https://github.com/divyansh3631' },
  { id: 'linkedin', label: 'LinkedIn · Divyansh Sharma', icon: Linkedin, external: 'https://www.linkedin.com/in/divyansh-sharma-8b1321136/' },
  { id: 'email', label: 'Email · divyansh3631@gmail.com', icon: Mail, external: 'mailto:divyansh3631@gmail.com' },
  { id: 'resume', label: 'Download Resume', icon: FileText, download: '/resume.pdf' },
]

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const pathname = usePathname()
  const router = useRouter()

  const filtered = query ? COMMANDS.filter((c) => c.label.toLowerCase().includes(query.toLowerCase())) : COMMANDS

  const toggle = useCallback(() => { setOpen((o) => !o); setQuery(''); setActive(0) }, [])
  const close = useCallback(() => { setOpen(false); setQuery(''); setActive(0) }, [])

  const run = useCallback((cmd?: Cmd) => {
    if (!cmd) return
    if (cmd.section) {
      if (pathname === '/') document.getElementById(cmd.section)?.scrollIntoView({ behavior: 'smooth' })
      else router.push(`/#${cmd.section}`)
    } else if (cmd.href) {
      router.push(cmd.href)
    } else if (cmd.external) {
      if (cmd.external.startsWith('mailto:')) window.location.href = cmd.external
      else window.open(cmd.external, '_blank')
    } else if (cmd.download) {
      const a = document.createElement('a'); a.href = cmd.download; a.download = 'Divyansh_Sharma_Resume.pdf'; a.click()
    }
    close()
  }, [pathname, router, close])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); toggle() }
      if (!open) return
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => (a + 1) % filtered.length) }
      if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => (a - 1 + filtered.length) % filtered.length) }
      if (e.key === 'Enter') { run(filtered[active]) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, toggle, close, active, filtered, run])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[1000] flex items-start justify-center pt-[15vh] px-4"
          onClick={close}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: -10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: -10 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="relative w-full max-w-xl rounded-2xl overflow-hidden glass-strong shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-4 border-b border-white/[0.07]">
              <Search size={16} className="text-[var(--text-muted)] shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => { setQuery(e.target.value); setActive(0) }}
                placeholder="Search commands…"
                className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
              />
              <kbd className="text-[11px] font-mono text-[var(--text-muted)] bg-white/[0.05] border border-white/[0.08] rounded px-1.5 py-0.5">ESC</kbd>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto py-2">
              {filtered.map((cmd, i) => {
                const Icon = cmd.icon
                return (
                  <button
                    key={cmd.id}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => run(cmd)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors"
                    style={{ background: i === active ? 'rgba(129,140,248,0.08)' : 'transparent' }}
                  >
                    <Icon size={15} style={{ color: i === active ? 'var(--indigo)' : 'var(--text-muted)' }} className="shrink-0" />
                    <span className="text-sm text-[var(--text-secondary)] flex-1">{cmd.label}</span>
                    {i === active && <ArrowRight size={13} className="text-[var(--indigo)]" />}
                  </button>
                )
              })}
              {filtered.length === 0 && (
                <p className="text-sm text-[var(--text-muted)] px-4 py-6 text-center">No results for &quot;{query}&quot;</p>
              )}
            </div>

            <div className="px-4 py-2 border-t border-white/[0.07] flex items-center gap-4 text-[11px] text-[var(--text-muted)] font-mono">
              <span><kbd className="bg-white/[0.05] border border-white/[0.08] rounded px-1">↑↓</kbd> navigate</span>
              <span><kbd className="bg-white/[0.05] border border-white/[0.08] rounded px-1">↵</kbd> select</span>
              <span><kbd className="bg-white/[0.05] border border-white/[0.08] rounded px-1">esc</kbd> close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

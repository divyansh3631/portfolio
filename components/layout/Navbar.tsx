'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Command, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import ThemeToggle from '@/components/common/ThemeToggle'

const SCROLL_NAV = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Research', id: 'research' },
]

const LINK_NAV = [
  { label: 'Vision', href: '/vision' },
  { label: 'Blog', href: '/blog' },
]

// </> code-tag logo mark. `gid` keeps the gradient id unique per instance.
function LogoMark({ gid, w = 38, h = 30 }: { gid: string; w?: number; h?: number }) {
  const stroke = `url(#${gid})`
  return (
    <svg width={w} height={h} viewBox="0 0 40 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#818cf8" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <path d="M12 9 L5 16 L12 23" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M23 6.5 L17 25.5" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M28 9 L35 16 L28 23" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (pathname !== '/') return
    const ids = SCROLL_NAV.map((n) => n.id)
    const observer = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting)
        if (vis.length) setActive(vis[vis.length - 1].target.id)
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [pathname])

  // When we land on home with a target section (e.g. navigating back from /blog), scroll to it.
  useEffect(() => {
    if (pathname !== '/') return
    const hash = window.location.hash.slice(1)
    if (!hash) return
    const scrollToTarget = () => {
      const el = document.getElementById(hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
    // wait a frame for the home sections to mount
    const t = setTimeout(scrollToTarget, 120)
    return () => clearTimeout(t)
  }, [pathname])

  const scroll = (id: string) => {
    setMobileOpen(false)
    if (pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      // On another page (Vision/Blog) — route home, then the effect above scrolls.
      router.push(`/#${id}`)
    }
  }
  const openPalette = () => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }))

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 inset-x-0 z-40 px-4"
    >
      {/* Desktop — single liquid-glass pill */}
      <div className="hidden lg:flex justify-center">
        <div className={`liquid-glass rounded-full transition-all duration-500 py-1.5 max-w-full ${scrolled ? 'w-[880px]' : 'w-[960px]'}`}>
          <div className="flex items-center justify-between gap-4 pl-5 pr-2.5 relative z-50">
            {/* Logo */}
            <button onClick={() => scroll('hero')} className="shrink-0 transition-transform hover:scale-105 active:scale-95" data-cursor aria-label="Home">
              <LogoMark gid="navLogoD" />
            </button>

            {/* Desktop nav */}
            <nav className="flex items-center gap-6">
              {SCROLL_NAV.map((n) => (
                <button key={n.id} onClick={() => scroll(n.id)}
                  className="text-[13px] transition-colors hover-underline"
                  style={{ color: active === n.id ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                  {n.label}
                </button>
              ))}
              {LINK_NAV.map((n) => (
                <Link key={n.href} href={n.href}
                  className="text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors hover-underline">
                  {n.label}
                </Link>
              ))}
            </nav>

            {/* Right cluster */}
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={openPalette} data-cursor
                className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] border border-[var(--border)] rounded-full px-2.5 py-1.5 hover:border-[var(--border-strong)] transition-colors">
                <Command size={11} />
                <span>K</span>
              </button>
              <ThemeToggle />
              <button onClick={() => scroll('contact')} data-cursor
                className="text-[13px] px-4 py-1.5 rounded-full font-medium transition-opacity hover:opacity-80"
                style={{ background: 'var(--gradient)', color: '#fff' }}>
                Hire me
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile — each control as its own floating liquid-glass element */}
      <div className="lg:hidden flex items-center justify-between relative z-50">
        <button onClick={() => scroll('hero')} data-cursor aria-label="Home"
          className="liquid-glass rounded-full w-11 h-11 flex items-center justify-center transition-transform active:scale-95">
          <span className="relative z-10"><LogoMark gid="navLogoM" w={30} h={24} /></span>
        </button>

        <div className="flex items-center gap-2.5">
          <div className="liquid-glass rounded-full w-11 h-11 flex items-center justify-center overflow-hidden">
            <span className="relative z-10 w-full h-full flex items-center justify-center"><ThemeToggle bare /></span>
          </div>
          <button onClick={() => setMobileOpen((o) => !o)} aria-label="Menu" data-cursor
            className="liquid-glass rounded-full w-11 h-11 flex items-center justify-center text-[var(--text-primary)]">
            <span className="relative z-10">{mobileOpen ? <X size={18} /> : <Menu size={18} />}</span>
          </button>
        </div>
      </div>

      {/* Mobile dropdown + tap-to-close backdrop */}
      {mobileOpen && (
        <>
          <button
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 z-40 cursor-default"
          />
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden fixed top-[4.75rem] left-4 right-4 z-50 glass-strong rounded-2xl p-3 shadow-2xl"
          >
            <div className="flex flex-col gap-0.5">
              {SCROLL_NAV.map((n) => (
                <button key={n.id} onClick={() => scroll(n.id)}
                  className="text-left text-[15px] py-3 px-4 rounded-xl transition-colors"
                  style={{ color: active === n.id ? 'var(--text-primary)' : 'var(--text-secondary)', background: active === n.id ? 'var(--glass-bg)' : 'transparent' }}>
                  {n.label}
                </button>
              ))}
              <div className="h-px bg-[var(--border)] my-1.5" />
              {LINK_NAV.map((n) => (
                <Link key={n.href} href={n.href} onClick={() => setMobileOpen(false)}
                  className="text-[15px] py-3 px-4 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--glass-bg)] transition-colors">
                  {n.label}
                </Link>
              ))}
              <button onClick={() => scroll('contact')}
                className="mt-2 text-[15px] py-3 rounded-xl font-medium text-white text-center"
                style={{ background: 'var(--gradient)' }}>
                Hire me
              </button>
            </div>
          </motion.div>
        </>
      )}
    </motion.header>
  )
}

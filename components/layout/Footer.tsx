'use client'
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

const NAV = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Research', id: 'research' },
  { label: 'Contact', id: 'contact' },
]

export default function Footer() {
  const pathname = usePathname()
  const router = useRouter()
  const scroll = (id: string) => {
    if (pathname === '/') document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    else router.push(`/#${id}`)
  }

  return (
    <footer className="border-t border-[var(--border)] pt-16 pb-10 relative">
      <div className="container-wide">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr] gap-10 mb-14">
          {/* Brand */}
          <div>
            <p className="font-bold text-lg mb-3">
              <span className="text-gradient">Divyansh Sharma</span>
            </p>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
              Software Engineer building scalable software, backend systems, and AI-powered solutions. Currently interning at Infollion Research Services.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a href="https://github.com/divyansh3631" target="_blank" rel="noreferrer" aria-label="GitHub" data-cursor
                className="w-9 h-9 rounded-full flex items-center justify-center border border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--indigo)] transition-all">
                <Github size={16} />
              </a>
              <a href="https://www.linkedin.com/in/divyansh-sharma-8b1321136/" target="_blank" rel="noreferrer" aria-label="LinkedIn" data-cursor
                className="w-9 h-9 rounded-full flex items-center justify-center border border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--indigo)] transition-all">
                <Linkedin size={16} />
              </a>
              <a href="mailto:divyansh3631@gmail.com" aria-label="Email" data-cursor
                className="w-9 h-9 rounded-full flex items-center justify-center border border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--indigo)] transition-all">
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Navigate */}
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-4">Navigate</p>
            <ul className="space-y-2.5">
              {NAV.map((n) => (
                <li key={n.id}>
                  <button onClick={() => scroll(n.id)} className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* More */}
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-4">More</p>
            <ul className="space-y-2.5">
              <li><Link href="/vision" className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Vision</Link></li>
              <li><Link href="/blog" className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Blog</Link></li>
              <li><a href="/resume.pdf" download="Divyansh_Sharma_Resume.pdf" className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Résumé</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-8 border-t border-[var(--border)]">
          <p className="text-xs text-[var(--text-muted)] text-center sm:text-left">
            © {new Date().getFullYear()} Divyansh Sharma. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-[var(--text-muted)]">
              Built with{' '}
              <span className="text-[var(--text-secondary)]">Next.js</span>,{' '}
              <span className="text-[var(--text-secondary)]">TypeScript</span> &amp;{' '}
              <span className="text-[var(--text-secondary)]">Tailwind CSS</span>
            </p>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} data-cursor
              className="w-8 h-8 rounded-full flex items-center justify-center border border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--indigo)] transition-all shrink-0"
              aria-label="Back to top">
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

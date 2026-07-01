'use client'
import { ReactNode, useEffect } from 'react'

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Respect reduced-motion users — no smooth-scroll hijack
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let lenis: any
    let raf = 0

    ;(async () => {
      const Lenis = (await import('lenis')).default
      lenis = new Lenis({
        // Premium exponential ease — the classic "buttery" Lenis inertia
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
        syncTouch: false,    // native touch scrolling on mobile (smoother)
      })
      const loop = (t: number) => {
        lenis.raf(t)
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    })()

    return () => {
      if (lenis) lenis.destroy()
      cancelAnimationFrame(raf)
    }
  }, [])

  return <>{children}</>
}

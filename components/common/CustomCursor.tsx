'use client'
import { useEffect, useRef, useState } from 'react'

// Premium cursor:
//  - dot tracks the pointer EXACTLY (no lag)
//  - ring follows with a tight lerp (feels magnetically connected, not laggy)
//  - morphs + inverts over interactive elements, reacts to clicks
// Single rAF loop, GPU transforms only. Orbs run on the compositor thread
// (pure CSS) so this loop never competes for the main thread.
export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!window.matchMedia('(pointer: fine)').matches) return
    setEnabled(true)

    const px = window.innerWidth / 2, py = window.innerHeight / 2
    const target = { x: px, y: py }
    const ring = { x: px, y: py }
    let raf = 0
    let hovering = false
    let pressed = false

    const applyRing = () => {
      if (!ringRef.current) return
      const scale = pressed ? 0.8 : 1
      ringRef.current.style.transform =
        `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${scale})`
    }

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX
      target.y = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
        dotRef.current.style.opacity = '1'
      }
    }

    const setHover = (on: boolean) => {
      if (on === hovering || !ringRef.current) return
      hovering = on
      const r = ringRef.current
      // Grow + subtle indigo tint on hover — but keep the same colour (no inversion)
      r.style.width = on ? '46px' : '26px'
      r.style.height = on ? '46px' : '26px'
      r.style.backgroundColor = on ? 'color-mix(in srgb, var(--indigo) 14%, transparent)' : 'transparent'
      r.style.borderColor = 'color-mix(in srgb, var(--indigo) 75%, transparent)'
      if (dotRef.current) dotRef.current.style.opacity = on ? '0' : '1'
    }

    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement)?.closest?.('a, button, [data-cursor], input, textarea, [role="button"]')
      setHover(!!el)
    }
    const onDown = () => { pressed = true; applyRing() }
    const onUp = () => { pressed = false; applyRing() }
    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0'
      if (ringRef.current) ringRef.current.style.opacity = '0'
    }
    const onEnter = () => { if (ringRef.current) ringRef.current.style.opacity = '1' }

    const loop = () => {
      // Tight follow — high factor keeps the ring locked to the pointer
      ring.x += (target.x - ring.x) * 0.35
      ring.y += (target.y - ring.y) * 0.35
      applyRing()
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      cancelAnimationFrame(raf)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full border-2"
        style={{
          width: 26, height: 26,
          borderColor: 'color-mix(in srgb, var(--indigo) 75%, transparent)',
          willChange: 'width, height, transform, background-color',
          transition: 'width .25s cubic-bezier(.16,1,.3,1), height .25s cubic-bezier(.16,1,.3,1), background-color .25s, border-color .25s, opacity .25s',
        }}
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full"
        style={{ width: 5, height: 5, background: 'var(--indigo)', willChange: 'transform', transition: 'opacity .25s' }}
      />
    </>
  )
}

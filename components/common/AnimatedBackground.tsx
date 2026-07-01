// Fixed ambient background behind all content.
// Orbs animate via pure CSS keyframes on the compositor thread — zero main-thread
// cost, so cursor + scroll stay buttery. No JS, so this is a server component.
export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" style={{ contain: 'strict' }}>
      <div className="absolute inset-0" style={{ background: 'var(--bg-0)' }} />

      <div
        className="orb orb-1 absolute rounded-full"
        style={{
          width: 600, height: 600, left: '-8%', top: '-6%',
          background: 'radial-gradient(circle, color-mix(in srgb, var(--indigo) 55%, transparent), transparent 70%)',
          filter: 'blur(80px)', opacity: 0.26,
        }}
      />
      <div
        className="orb orb-2 absolute rounded-full"
        style={{
          width: 520, height: 520, right: '-6%', top: '18%',
          background: 'radial-gradient(circle, color-mix(in srgb, var(--cyan) 50%, transparent), transparent 70%)',
          filter: 'blur(80px)', opacity: 0.22,
        }}
      />
      <div
        className="orb orb-3 absolute rounded-full"
        style={{
          width: 460, height: 460, left: '38%', bottom: '-12%',
          background: 'radial-gradient(circle, color-mix(in srgb, var(--indigo) 45%, transparent), transparent 70%)',
          filter: 'blur(90px)', opacity: 0.18,
        }}
      />

      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 100% 80% at 50% 40%, transparent 45%, var(--bg-0) 100%)' }} />
    </div>
  )
}

'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const SKILLS: Record<string, { items: string[]; color: string }> = {
  Languages:         { items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C++'], color: '#818cf8' },
  'Backend & APIs':  { items: ['Node.js', 'FastAPI', 'Express.js', 'REST APIs'], color: '#22d3ee' },
  Frontend:          { items: ['React', 'HTML / CSS', 'Tailwind CSS', 'Material UI'], color: '#a78bfa' },
  'AI & ML':         { items: ['TensorFlow', 'XGBoost', 'Scikit-learn', 'OpenCV', 'CNN-LSTM', 'Pandas', 'NumPy'], color: '#34d399' },
  Databases:         { items: ['MySQL', 'MongoDB', 'Firebase', 'Oracle / PL-SQL', 'SQLite'], color: '#fb923c' },
  'Tools & DevOps':  { items: ['Git', 'Docker', 'GitHub', 'CI/CD', 'Linux', 'Postman'], color: '#f472b6' },
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="skills" ref={ref} className="section-pad" style={{ background: 'linear-gradient(180deg, transparent, rgba(34,211,238,0.02) 50%, transparent)' }}>
      <div className="container-wide">
        <motion.p
          initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs tracking-widest uppercase text-[var(--indigo)] mb-4"
        >
          Skills
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-bold mb-14 leading-tight"
          style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
        >
          My <span className="text-gradient">toolkit</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(SKILLS).map(([category, { items, color }], ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl p-5 glass"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full" style={{ background: color, boxShadow: `0 0 8px ${color}80` }} />
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">{category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: ci * 0.08 + si * 0.05 }}
                    whileHover={{ scale: 1.05, borderColor: color + '66' }}
                    className="px-2.5 py-1 rounded-lg text-xs text-[var(--text-secondary)] bg-white/[0.04] border border-white/[0.07] cursor-default transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

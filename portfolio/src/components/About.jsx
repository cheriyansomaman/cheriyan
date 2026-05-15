import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const philosophyPoints = [
  {
    title: 'Craftsmanship',
    body: 'Code is craft. Every abstraction, every API surface, every UI interaction is a decision worth making deliberately. I optimize for clarity, not cleverness.',
    accent: '#3b82f6',
  },
  {
    title: 'Scalability',
    body: 'Build for 10x users from day one without over-engineering. Systems should grow gracefully, not break suddenly.',
    accent: '#8b5cf6',
  },
  {
    title: 'User Experience',
    body: 'Technology in service of humans. Performance is a feature. Accessibility is non-negotiable. Delight is the goal.',
    accent: '#06b6d4',
  },
  {
    title: 'Clean Architecture',
    body: 'Complexity is the enemy of velocity. Simple, modular, well-named code survives team growth and time. Prefer boring tech for boring problems.',
    accent: '#10b981',
  },
]

function AbstractPortrait({ darkMode }) {
  const portraitBg = darkMode
    ? 'linear-gradient(135deg, #111 0%, #161616 100%)'
    : 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)'
  const portraitBorder = darkMode ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(226,232,240,0.8)'
  const portraitShadow = darkMode ? 'none' : '0 8px 32px rgba(0,0,0,0.06)'
  const nameCOlor = darkMode ? 'rgba(255,255,255,0.7)' : '#1e293b'
  const roleColor = darkMode ? 'rgba(255,255,255,0.35)' : '#64748b'
  const barColor = darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'

  return (
    <div className="relative w-full aspect-square max-w-sm mx-auto lg:mx-0">
      <div
        className="w-full h-full rounded-3xl overflow-hidden"
        style={{ background: portraitBg, border: portraitBorder, boxShadow: portraitShadow }}
      >
        <div className="absolute inset-0">
          <motion.div
            className="absolute w-72 h-72 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)', top: '-20%', left: '-10%' }}
            animate={{ scale: [1, 1.1, 1], rotate: [0, 10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute w-64 h-64 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)', bottom: '-10%', right: '-10%' }}
            animate={{ scale: [1, 1.15, 1], rotate: [0, -8, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
          />
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold"
            style={{
              background: 'linear-gradient(135deg, rgba(99,102,241,0.25), rgba(6,182,212,0.15))',
              border: darkMode ? '2px solid rgba(255,255,255,0.1)' : '2px solid rgba(99,102,241,0.2)',
            }}
          >
            👤
          </div>
          <div className="text-center px-6">
            <p className="font-semibold text-lg" style={{ color: nameCOlor }}>Cheriyan Maman</p>
            <p className="text-sm" style={{ color: roleColor }}>Software Engineer</p>
          </div>
        </div>

        <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-emerald-400/60 animate-pulse" />
        <div className="absolute bottom-4 left-4 w-1 h-8 rounded-full" style={{ background: barColor }} />
        <div className="absolute bottom-4 left-7 w-1 h-5 rounded-full" style={{ background: barColor }} />
        <div className="absolute bottom-4 left-10 w-1 h-10 rounded-full" style={{ background: barColor }} />
      </div>
    </div>
  )
}

export default function About({ darkMode }) {
  const { ref, isVisible } = useScrollAnimation()

  const textPrimary = darkMode ? 'text-white' : 'text-slate-900'
  const textMuted = darkMode ? 'text-white/55' : 'text-slate-500'
  const sectionLabel = darkMode ? 'text-white/30' : 'text-slate-400'
  const cardBg = darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.85)'
  const cardBorder = darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(226,232,240,0.7)'
  const cardShadow = darkMode ? 'none' : '0 2px 12px rgba(0,0,0,0.04)'
  const statPrimary = darkMode ? 'text-white' : 'text-slate-900'
  const statMuted = darkMode ? 'text-white/35' : 'text-slate-400'

  return (
    <section id="about" className="relative py-32 px-6">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96"
          style={{ opacity: darkMode ? 0.15 : 0.06, background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          className="mb-16 max-w-xl"
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={`text-sm font-semibold tracking-widest uppercase mb-4 ${sectionLabel}`}>About</p>
          <h2 className={`text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] ${textPrimary}`}>
            Engineering
            <span
              className="block text-gradient"
              style={{ backgroundImage: 'linear-gradient(90deg, #a78bfa, #06b6d4)' }}
            >
              philosophy.
            </span>
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          <motion.div
            className="w-full lg:w-5/12"
            initial={{ opacity: 0, x: -40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <AbstractPortrait darkMode={darkMode} />

            <div
              className="mt-8 p-6 rounded-2xl"
              style={{ background: cardBg, border: `1px solid ${cardBorder}`, boxShadow: cardShadow }}
            >
              <p className={`text-sm leading-relaxed mb-4 ${textMuted}`}>
                Software engineer with a passion for building systems that matter. I obsess over the details that make the difference between software that works and software that feels inevitable.
              </p>
              <div className="flex gap-6">
                <div>
                  <p className={`text-2xl font-bold ${statPrimary}`}>17+</p>
                  <p className={`text-xs ${statMuted}`}>Repos shipped</p>
                </div>
                <div>
                  <p className={`text-2xl font-bold ${statPrimary}`}>5+</p>
                  <p className={`text-xs ${statMuted}`}>Languages used</p>
                </div>
                <div>
                  <p className={`text-2xl font-bold ${statPrimary}`}>∞</p>
                  <p className={`text-xs ${statMuted}`}>Lines debugged</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="w-full lg:w-7/12 flex flex-col gap-6">
            {philosophyPoints.map((point, i) => (
              <motion.div
                key={point.title}
                className="group p-6 rounded-2xl relative overflow-hidden"
                style={{ background: cardBg, border: `1px solid ${cardBorder}`, boxShadow: cardShadow }}
                initial={{ opacity: 0, x: 40 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ borderColor: darkMode ? 'rgba(255,255,255,0.15)' : point.accent + '40' }}
              >
                <div
                  className="absolute left-0 top-0 bottom-0 w-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: point.accent }}
                />
                <h3 className="text-base font-semibold mb-2" style={{ color: point.accent }}>
                  {point.title}
                </h3>
                <p className={`text-sm leading-relaxed ${textMuted}`}>{point.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

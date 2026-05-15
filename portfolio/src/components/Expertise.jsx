import { motion } from 'framer-motion'
import { Monitor, Server, GitBranch, Cloud, Zap, Terminal } from 'lucide-react'
import { expertiseAreas } from '../data/expertise'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const iconMap = { Monitor, Server, GitBranch, Cloud, Zap, Terminal }

function ExpertiseCard({ area, index, darkMode }) {
  const Icon = iconMap[area.icon]
  const { ref, isVisible } = useScrollAnimation()

  const cardBg = darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.85)'
  const cardBorder = darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(226,232,240,0.7)'
  const cardShadow = darkMode ? 'none' : '0 2px 12px rgba(0,0,0,0.04)'
  const cardHoverBorder = darkMode ? 'rgba(255,255,255,0.15)' : 'rgba(99,102,241,0.25)'
  const textPrimary = darkMode ? '#ffffff' : '#0f172a'
  const textMuted = darkMode ? 'rgba(255,255,255,0.4)' : '#64748b'
  const skillBg = darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(99,102,241,0.04)'
  const skillBorder = darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(226,232,240,0.9)'
  const skillColor = darkMode ? 'rgba(255,255,255,0.4)' : '#64748b'

  return (
    <motion.div
      ref={ref}
      className="relative group rounded-2xl p-6 overflow-hidden cursor-default"
      style={{
        background: cardBg,
        border: `1px solid ${cardBorder}`,
        boxShadow: cardShadow,
      }}
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, borderColor: cardHoverBorder }}
    >
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{ background: `radial-gradient(ellipse at 30% 30%, ${area.glowColor} 0%, transparent 70%)` }}
      />

      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-gradient-to-br ${area.color} border ${area.borderColor}`}>
        <Icon size={20} className={darkMode ? 'text-white/80' : 'text-slate-700'} />
      </div>

      <h3 className="text-lg font-semibold mb-3" style={{ color: textPrimary }}>{area.title}</h3>
      <p className="text-sm leading-relaxed mb-5" style={{ color: textMuted }}>{area.description}</p>

      <div className="flex flex-wrap gap-1.5">
        {area.skills.map(skill => (
          <span
            key={skill}
            className="text-xs px-2.5 py-1 rounded-md font-mono"
            style={{ color: skillColor, background: skillBg, border: `1px solid ${skillBorder}` }}
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Expertise({ darkMode }) {
  const { ref, isVisible } = useScrollAnimation()

  const textPrimary = darkMode ? 'text-white' : 'text-slate-900'
  const textMuted = darkMode ? 'text-white/40' : 'text-slate-400'
  const sectionLabel = darkMode ? 'text-white/30' : 'text-slate-400'

  return (
    <section id="expertise" className="relative py-32 px-6">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px]"
          style={{ opacity: darkMode ? 0.2 : 0.08, background: 'radial-gradient(ellipse, rgba(99,102,241,0.3) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-20 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={`text-sm font-semibold tracking-widest uppercase mb-4 ${sectionLabel}`}>Engineering Expertise</p>
          <h2 className={`text-5xl md:text-6xl font-bold mb-6 tracking-tight leading-[1.05] ${textPrimary}`}>
            Depth across
            <span
              className="block text-gradient"
              style={{ backgroundImage: 'linear-gradient(90deg, #8b5cf6, #06b6d4)' }}
            >
              the full stack.
            </span>
          </h2>
          <p className={`text-lg leading-relaxed ${textMuted}`}>
            From pixel-perfect interfaces to distributed systems at scale. Every layer of the stack, built with intention.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {expertiseAreas.map((area, index) => (
            <ExpertiseCard key={area.id} area={area} index={index} darkMode={darkMode} />
          ))}
        </div>
      </div>
    </section>
  )
}

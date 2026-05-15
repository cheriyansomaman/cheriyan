import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ArrowUpRight } from 'lucide-react'
import { allProjects } from '../data/projects'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const categories = ['All', 'Full-stack', 'Back-end', 'Utilities', 'Experimental']

function ProjectCard({ project, darkMode }) {
  const cardBg = darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.85)'
  const cardBorder = darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(226,232,240,0.7)'
  const cardShadow = darkMode ? 'none' : '0 2px 12px rgba(0,0,0,0.04)'
  const cardHoverBorder = darkMode ? 'rgba(255,255,255,0.15)' : 'rgba(99,102,241,0.3)'
  const textPrimary = darkMode ? '#ffffff' : '#0f172a'
  const textMuted = darkMode ? 'rgba(255,255,255,0.40)' : '#64748b'
  const skillBg = darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)'
  const skillBorder = darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(226,232,240,0.9)'
  const skillColor = darkMode ? 'rgba(255,255,255,0.35)' : '#64748b'
  const divider = darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(226,232,240,0.7)'
  const iconBtn = darkMode
    ? 'rgba(255,255,255,0.08) border border-white/10 text-white/40 hover:text-white/80 hover:border-white/25'
    : 'rgba(99,102,241,0.06) border border-slate-200 text-slate-400 hover:text-indigo-600 hover:border-indigo-300'

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl p-6 overflow-hidden cursor-default"
      style={{ background: cardBg, border: `1px solid ${cardBorder}`, boxShadow: cardShadow }}
      whileHover={{ y: -4, borderColor: cardHoverBorder }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 20% 20%, ${project.accentColor}08 0%, transparent 60%)` }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${project.accentColor}50, transparent)` }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold"
            style={{
              background: `${project.accentColor}15`,
              border: `1px solid ${project.accentColor}25`,
              color: project.accentColor,
            }}
          >
            {project.title.charAt(0)}
          </div>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {[
              { href: project.github, Icon: Github },
              { href: project.demo, Icon: ArrowUpRight },
            ].map(({ href, Icon }) => (
              <a
                key={href + Icon.name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                style={{ background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(99,102,241,0.06)', border: `1px solid ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(226,232,240,0.9)'}`, color: darkMode ? 'rgba(255,255,255,0.4)' : '#64748b' }}
              >
                <Icon size={13} />
              </a>
            ))}
          </div>
        </div>

        <h3 className="text-base font-semibold mb-2" style={{ color: textPrimary }}>{project.title}</h3>
        <p className="text-sm leading-relaxed mb-5" style={{ color: textMuted }}>{project.description}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map(t => (
            <span key={t} className="text-xs px-2 py-1 rounded-md font-mono" style={{ color: skillColor, background: skillBg, border: `1px solid ${skillBorder}` }}>
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="text-xs px-2 py-1 rounded-md" style={{ color: textMuted }}>+{project.tech.length - 4}</span>
          )}
        </div>

        <div className="mt-4 pt-4 flex items-center justify-between" style={{ borderTop: `1px solid ${divider}` }}>
          <span
            className="text-xs font-medium px-2.5 py-1 rounded-full"
            style={{ color: project.accentColor, background: `${project.accentColor}12` }}
          >
            {project.category}
          </span>
        </div>
      </div>
    </motion.article>
  )
}

export default function ProjectsGrid({ darkMode }) {
  const [activeFilter, setActiveFilter] = useState('All')
  const { ref, isVisible } = useScrollAnimation()

  const filtered = activeFilter === 'All' ? allProjects : allProjects.filter(p => p.category === activeFilter)

  const textPrimary = darkMode ? 'text-white' : 'text-slate-900'
  const sectionLabel = darkMode ? 'text-white/30' : 'text-slate-400'

  const filterBtn = (active) => {
    if (active) {
      return darkMode
        ? 'bg-white/10 text-white border border-white/20'
        : 'bg-indigo-600 text-white border border-indigo-600 shadow-sm'
    }
    return darkMode
      ? 'text-white/40 hover:text-white/70 border border-transparent hover:border-white/10'
      : 'text-slate-500 hover:text-slate-800 border border-transparent hover:border-slate-200 hover:bg-white'
  }

  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={`text-sm font-semibold tracking-widest uppercase mb-4 ${sectionLabel}`}>All Projects</p>
          <h2 className={`text-5xl md:text-6xl font-bold mb-6 tracking-tight leading-[1.05] ${textPrimary}`}>
            Everything
            <span
              className="block text-gradient"
              style={{ backgroundImage: 'linear-gradient(90deg, #3b82f6, #8b5cf6)' }}
            >
              I've built.
            </span>
          </h2>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filterBtn(activeFilter === cat)}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map(project => (
              <ProjectCard key={project.id} project={project} darkMode={darkMode} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

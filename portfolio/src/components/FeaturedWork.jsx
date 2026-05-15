import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'
import { featuredProjects } from '../data/projects'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

function ProjectMockup({ project, darkMode }) {
  return (
    <div
      className="w-full aspect-video rounded-2xl relative overflow-hidden"
      style={{
        background: darkMode
          ? 'linear-gradient(135deg, #111 0%, #1a1a1a 100%)'
          : 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
        border: darkMode ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(226,232,240,0.8)',
        boxShadow: darkMode ? 'none' : '0 4px 24px rgba(0,0,0,0.06)',
      }}
    >
      <div
        className="absolute inset-0 opacity-50"
        style={{ background: `radial-gradient(ellipse at 50% 0%, ${project.accentColor}25 0%, transparent 70%)` }}
      />
      <div className="absolute inset-0 p-6 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            {['#ff5f57', '#febc2e', '#28c840'].map(c => (
              <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />
            ))}
          </div>
          <div
            className="flex-1 h-5 rounded-md ml-2"
            style={{ background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}
          />
        </div>
        <div className="flex gap-3 flex-1">
          <div className="w-1/4 flex flex-col gap-2">
            {[80, 60, 70, 50, 65].map((w, i) => (
              <div
                key={i}
                className="h-4 rounded"
                style={{
                  width: `${w}%`,
                  background: darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                }}
              />
            ))}
          </div>
          <div className="flex-1 flex flex-col gap-3">
            <div
              className="flex-1 rounded-xl"
              style={{
                background: `linear-gradient(135deg, ${project.accentColor}15, ${project.accentColor}05)`,
                border: `1px solid ${project.accentColor}20`,
              }}
            />
            <div className="flex gap-2">
              {[60, 40, 50].map((w, i) => (
                <div
                  key={i}
                  className="h-6 rounded-lg"
                  style={{
                    width: `${w}%`,
                    background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function FeaturedCard({ project, index, darkMode }) {
  const { ref, isVisible } = useScrollAnimation()
  const isEven = index % 2 === 0

  const cardBg = darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.8)'
  const cardBorder = darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(226,232,240,0.8)'
  const textPrimary = darkMode ? '#ffffff' : '#0f172a'
  const textSecondary = darkMode ? 'rgba(255,255,255,0.5)' : '#475569'
  const textMuted = darkMode ? 'rgba(255,255,255,0.35)' : '#64748b'
  const badgeBg = darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.7)'
  const badgeBorder = darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(226,232,240,0.8)'
  const linkSecondary = darkMode ? 'rgba(255,255,255,0.5)' : '#64748b'

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-20 items-center`}
      initial={{ opacity: 0, y: 60 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="w-full lg:w-7/12">
        <motion.div
          whileHover={{ scale: 1.02, y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <ProjectMockup project={project} darkMode={darkMode} />
        </motion.div>
      </div>

      <div className="w-full lg:w-5/12 flex flex-col gap-6">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span
              className="text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full"
              style={{
                color: project.accentColor,
                background: `${project.accentColor}15`,
                border: `1px solid ${project.accentColor}30`,
              }}
            >
              {project.category}
            </span>
            <span style={{ color: darkMode ? 'rgba(255,255,255,0.25)' : '#cbd5e1', fontSize: '0.75rem' }}>0{index + 1}</span>
          </div>

          <h3 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight" style={{ color: textPrimary }}>
            {project.title}
          </h3>
          <p className="text-lg mb-4 leading-relaxed" style={{ color: textSecondary }}>
            {project.description}
          </p>
          <p className="text-sm leading-relaxed" style={{ color: textMuted }}>
            {project.longDescription}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tech.map(t => (
            <span
              key={t}
              className="text-xs px-3 py-1.5 rounded-lg font-mono"
              style={{ color: textMuted, background: badgeBg, border: `1px solid ${badgeBorder}` }}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm transition-colors group"
            style={{ color: linkSecondary }}
            whileHover={{ x: 2 }}
          >
            <Github size={15} />
            Source
            <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.a>
          <motion.a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium transition-colors group"
            style={{ color: project.accentColor }}
            whileHover={{ x: 2 }}
          >
            <ExternalLink size={15} />
            View Repo
            <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}

export default function FeaturedWork({ darkMode }) {
  const { ref, isVisible } = useScrollAnimation()

  const textPrimary = darkMode ? 'text-white' : 'text-slate-900'
  const textMuted = darkMode ? 'text-white/40' : 'text-slate-400'
  const sectionLabel = darkMode ? 'text-white/30' : 'text-slate-400'

  return (
    <section id="work" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          className="mb-20 max-w-2xl"
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={`text-sm font-semibold tracking-widest uppercase mb-4 ${sectionLabel}`}>Featured Work</p>
          <h2 className={`text-5xl md:text-6xl font-bold mb-6 tracking-tight leading-[1.05] ${textPrimary}`}>
            Products built
            <span
              className="block text-gradient"
              style={{ backgroundImage: 'linear-gradient(90deg, #6366f1, #06b6d4)' }}
            >
              with craft.
            </span>
          </h2>
          <p className={`text-lg leading-relaxed ${textMuted}`}>
            Selected projects that represent my best engineering work — systems designed to scale, interfaces designed to delight.
          </p>
        </motion.div>

        <div className="flex flex-col gap-28">
          {featuredProjects.map((project, index) => (
            <FeaturedCard key={project.id} project={project} index={index} darkMode={darkMode} />
          ))}
        </div>
      </div>
    </section>
  )
}

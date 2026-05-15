import { motion } from 'framer-motion'
import { timelineEvents } from '../data/timeline'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const typeColors = {
  origin: '#10b981',
  learning: '#3b82f6',
  milestone: '#f59e0b',
  growth: '#8b5cf6',
  exploration: '#06b6d4',
  present: '#f43f5e',
}

function TimelineItem({ event, index, darkMode }) {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const isEven = index % 2 === 0
  const color = typeColors[event.type]

  const cardBg = darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.85)'
  const cardBorder = darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(226,232,240,0.7)'
  const cardShadow = darkMode ? 'none' : '0 2px 12px rgba(0,0,0,0.04)'
  const cardHoverBorder = darkMode ? 'rgba(255,255,255,0.15)' : color + '30'
  const textPrimary = darkMode ? '#ffffff' : '#0f172a'
  const textMuted = darkMode ? 'rgba(255,255,255,0.40)' : '#64748b'
  const lineColor = darkMode ? 'rgba(255,255,255,0.12)' : 'rgba(226,232,240,0.8)'

  return (
    <motion.div
      ref={ref}
      className={`relative flex ${isEven ? 'flex-row' : 'flex-row-reverse'} gap-8 items-start`}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={`w-5/12 ${isEven ? 'text-right' : 'text-left'}`}>
        <motion.div
          className="inline-block p-5 rounded-2xl cursor-default"
          style={{ background: cardBg, border: `1px solid ${cardBorder}`, boxShadow: cardShadow }}
          whileHover={{ y: -3, borderColor: cardHoverBorder }}
        >
          <p className="text-xs font-mono mb-2" style={{ color }}>{event.year}</p>
          <h3 className="text-base font-semibold mb-2" style={{ color: textPrimary }}>{event.title}</h3>
          <p className="text-sm leading-relaxed mb-3" style={{ color: textMuted }}>{event.description}</p>
          <div className={`flex flex-wrap gap-1.5 ${isEven ? 'justify-end' : 'justify-start'}`}>
            {event.tags.map(tag => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-md"
                style={{ color, background: `${color}12`, border: `1px solid ${color}20` }}
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="relative flex flex-col items-center" style={{ width: '2px', zIndex: 10 }}>
        <motion.div
          className="w-4 h-4 rounded-full border-2 flex-shrink-0 mt-6"
          style={{
            background: color,
            borderColor: darkMode ? '#0a0a0a' : '#f8fafc',
            boxShadow: `0 0 12px ${color}60`,
          }}
          initial={{ scale: 0 }}
          animate={isVisible ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
        />
      </div>

      <div className="w-5/12" />
    </motion.div>
  )
}

export default function Timeline({ darkMode }) {
  const { ref, isVisible } = useScrollAnimation()

  const textPrimary = darkMode ? 'text-white' : 'text-slate-900'
  const sectionLabel = darkMode ? 'text-white/30' : 'text-slate-400'
  const lineStyle = {
    background: darkMode
      ? 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.12), rgba(255,255,255,0.12), transparent)'
      : 'linear-gradient(to bottom, transparent, rgba(226,232,240,0.9), rgba(226,232,240,0.9), transparent)',
  }

  return (
    <section className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-20 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className={`text-sm font-semibold tracking-widest uppercase mb-4 ${sectionLabel}`}>Journey</p>
          <h2 className={`text-5xl md:text-6xl font-bold mb-6 tracking-tight leading-[1.05] ${textPrimary}`}>
            How I got
            <span
              className="block text-gradient"
              style={{ backgroundImage: 'linear-gradient(90deg, #10b981, #3b82f6)' }}
            >
              here.
            </span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px]" style={lineStyle} />
          <div className="flex flex-col gap-10">
            {timelineEvents.map((event, index) => (
              <TimelineItem key={event.year} event={event} index={index} darkMode={darkMode} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

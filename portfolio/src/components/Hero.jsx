import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero({ darkMode }) {
  const scrollToWork = () => document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })
  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  const textPrimary = darkMode ? 'text-white' : 'text-slate-900'
  const textSecondary = darkMode ? 'text-white/50' : 'text-slate-500'
  const textMuted = darkMode ? 'text-white/35' : 'text-slate-400'
  const badgeBg = darkMode ? 'glass border-white/15' : 'bg-white border-slate-200 shadow-sm'
  const badgeText = darkMode ? 'text-white/60' : 'text-slate-500'
  const badgeDot = 'bg-emerald-400'
  const socialBtn = darkMode
    ? 'glass border border-white/10 text-white/40 hover:text-white/80 hover:border-white/25'
    : 'bg-white border border-slate-200 text-slate-400 hover:text-slate-700 hover:border-slate-300 shadow-sm'
  const scrollIndicator = darkMode ? 'text-white/25 hover:text-white/50' : 'text-slate-300 hover:text-slate-500'

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
      {/* Ambient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="ambient-orb w-[700px] h-[700px]"
          style={{
            background: 'radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)',
            top: '-10%', left: '10%',
          }}
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="ambient-orb w-[500px] h-[500px]"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)',
            bottom: '10%', right: '5%',
          }}
          animate={{ x: [0, -20, 0], y: [0, 25, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        <motion.div
          className="ambient-orb w-[400px] h-[400px]"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
            top: '50%', left: '60%',
          }}
          animate={{ x: [0, 15, 0], y: [0, -15, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        />

        {/* Grid */}
        <div
          className="absolute inset-0"
          style={{
            opacity: darkMode ? 0.025 : 0.04,
            backgroundImage: 'linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <motion.div
        className="relative z-10 max-w-5xl mx-auto text-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Badge */}
        <motion.div variants={item} className="flex justify-center mb-8">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm border ${badgeBg} ${badgeText}`}>
            <span className={`w-2 h-2 rounded-full ${badgeDot} animate-pulse`} />
            Available for new opportunities
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={item}
          className={`text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-6 leading-[0.95] ${textPrimary}`}
        >
          <span className="block">Cheriyan</span>
          <span
            className="block text-gradient"
            style={{
              backgroundImage: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)',
            }}
          >
            Maman
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          variants={item}
          className={`text-xl sm:text-2xl md:text-3xl font-light tracking-tight mb-4 max-w-3xl mx-auto ${textSecondary}`}
        >
          Software Engineer crafting
          <span className={darkMode ? 'text-white/80' : 'text-slate-700'}> scalable digital experiences.</span>
        </motion.p>

        {/* Sub description */}
        <motion.p
          variants={item}
          className={`text-base md:text-lg max-w-xl mx-auto mb-12 leading-relaxed ${textMuted}`}
        >
          Full-stack engineer specializing in high-performance systems, elegant interfaces, and products that scale.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <motion.button
            onClick={scrollToWork}
            className="px-8 py-3.5 rounded-2xl font-semibold text-white text-sm tracking-wide transition-all"
            style={{
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              boxShadow: '0 0 40px rgba(99,102,241,0.3)',
            }}
            whileHover={{ scale: 1.03, boxShadow: '0 0 60px rgba(99,102,241,0.5)' }}
            whileTap={{ scale: 0.97 }}
          >
            View Work
          </motion.button>

          <motion.button
            onClick={scrollToContact}
            className={`px-8 py-3.5 rounded-2xl font-semibold text-sm tracking-wide transition-all ${
              darkMode
                ? 'text-white/80 glass border border-white/15 hover:bg-white/10'
                : 'text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 shadow-sm'
            }`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Contact
          </motion.button>

          <motion.a
            href="/cheriyan/cv-cheriyan-kadachira-maman.pdf"
            download
            className={`px-8 py-3.5 rounded-2xl font-semibold text-sm tracking-wide transition-colors ${
              darkMode ? 'text-white/60 hover:text-white/90' : 'text-slate-500 hover:text-slate-800'
            }`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Download Resume ↓
          </motion.a>
        </motion.div>

        {/* Social */}
        <motion.div variants={item} className="flex items-center justify-center gap-6">
          {[
            { icon: Github, href: 'https://github.com/cheriyansomaman', label: 'GitHub' },
            { icon: Linkedin, href: 'https://www.linkedin.com/in/cheriyankm/', label: 'LinkedIn' },
            { icon: Mail, href: 'mailto:cheriyansomaman@gmail.com', label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${socialBtn}`}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon size={16} />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToWork}
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-colors ${scrollIndicator}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.button>
    </section>
  )
}

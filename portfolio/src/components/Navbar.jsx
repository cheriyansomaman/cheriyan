import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useNavbarBlur } from '../hooks/useScrollAnimation'

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ darkMode, onToggleDark }) {
  const scrolled = useNavbarBlur()
  const [mobileOpen, setMobileOpen] = useState(false)

  const scrollTo = (href) => {
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const navText = darkMode ? 'text-white/60 hover:text-white/95' : 'text-slate-500 hover:text-slate-900'
  const logoText = darkMode ? 'text-white/90' : 'text-slate-800'
  const hireBtn = darkMode
    ? 'text-white glass border border-white/15 hover:bg-white/10'
    : 'text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 shadow-sm'
  const themeBtn = darkMode
    ? 'text-white/50 hover:text-white/80 hover:bg-white/8'
    : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled ? 'glass-dark border-b py-3' : 'bg-transparent py-5'
        } ${scrolled && !darkMode ? 'border-slate-200/80' : scrolled ? 'border-white/8' : ''}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <motion.button
            className="flex items-center gap-2.5 group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-400 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-sm">CM</span>
            </div>
            <span className={`font-semibold text-sm tracking-wide ${logoText}`}>Portfolio</span>
          </motion.button>

          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link, i) => (
              <motion.li key={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
              >
                <button
                  onClick={() => scrollTo(link.href)}
                  className={`px-4 py-2 text-sm transition-colors duration-200 rounded-lg ${navText} ${darkMode ? 'hover:bg-white/5' : 'hover:bg-slate-100'}`}
                >
                  {link.label}
                </button>
              </motion.li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onToggleDark}
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${themeBtn}`}
              aria-label="Toggle theme"
            >
              {darkMode ? '◑' : '○'}
            </button>
            <motion.button
              onClick={() => scrollTo('#contact')}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-all ${hireBtn}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Hire me
            </motion.button>
          </div>

          <button
            className={`md:hidden p-2 ${darkMode ? 'text-white/70 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-35 glass-dark md:hidden flex flex-col"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            <div className={`flex items-center justify-between px-6 py-5 border-b ${darkMode ? 'border-white/10' : 'border-slate-200'}`}>
              <span className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Menu</span>
              <button onClick={() => setMobileOpen(false)} className={darkMode ? 'text-white/70 p-2' : 'text-slate-500 p-2'}>
                <X size={20} />
              </button>
            </div>
            <ul className="flex flex-col gap-1 p-6">
              {navLinks.map((link, i) => (
                <motion.li key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <button
                    onClick={() => scrollTo(link.href)}
                    className={`w-full text-left px-4 py-3 text-lg rounded-xl transition-all ${
                      darkMode ? 'text-white/70 hover:text-white hover:bg-white/5' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

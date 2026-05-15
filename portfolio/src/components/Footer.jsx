import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'

const footerLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer({ darkMode }) {
  const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  const divider = darkMode ? 'border-white/6' : 'border-slate-200/80'
  const logoText = darkMode ? 'text-white/60' : 'text-slate-500'
  const navText = darkMode ? 'text-white/35 hover:text-white/70' : 'text-slate-400 hover:text-slate-700'
  const navHover = darkMode ? 'hover:bg-white/4' : 'hover:bg-slate-100'
  const iconBtn = darkMode ? 'text-white/30 hover:text-white/70 hover:bg-white/6' : 'text-slate-300 hover:text-slate-600 hover:bg-slate-100'
  const copy = darkMode ? 'text-white/20' : 'text-slate-300'
  const built = darkMode ? 'text-white/15' : 'text-slate-300'

  return (
    <footer className={`relative border-t py-12 px-6 ${divider}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-400 flex items-center justify-center">
              <span className="text-white font-bold text-sm">CM</span>
            </div>
            <span className={`font-medium text-sm ${logoText}`}>Cheriyan Maman</span>
          </motion.button>

          <nav className="flex flex-wrap justify-center gap-1">
            {footerLinks.map(link => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${navText} ${navHover}`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex gap-3">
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
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${iconBtn}`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={14} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className={`border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 ${divider}`}>
          <p className={`text-xs ${copy}`}>
            © {new Date().getFullYear()} Cheriyan Maman. All rights reserved.
          </p>
          <p className={`text-xs ${built}`}>
            Built with React · Tailwind · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}

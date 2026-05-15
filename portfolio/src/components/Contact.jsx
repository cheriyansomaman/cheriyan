import { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Send, ArrowUpRight } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const socialLinks = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/cheriyansomaman', handle: '@cheriyansomaman', color: '#6366f1' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/cheriyankm/', handle: 'in/cheriyankm', color: '#0ea5e9' },
  { icon: Mail, label: 'Email', href: 'mailto:cheriyansomaman@gmail.com', handle: 'cheriyansomaman@gmail.com', color: '#8b5cf6' },
]

export default function Contact({ darkMode }) {
  const { ref, isVisible } = useScrollAnimation()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1200))
    setSending(false)
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  const textPrimary = darkMode ? 'text-white' : 'text-slate-900'
  const textMuted = darkMode ? 'text-white/40' : 'text-slate-400'
  const sectionLabel = darkMode ? 'text-white/30' : 'text-slate-400'
  const cardBg = darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.85)'
  const cardBorder = darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(226,232,240,0.7)'
  const cardShadow = darkMode ? 'none' : '0 2px 12px rgba(0,0,0,0.04)'
  const inputBg = darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(248,250,252,1)'
  const inputBorder = darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(226,232,240,0.9)'
  const inputFocusBorder = darkMode ? 'rgba(255,255,255,0.3)' : 'rgba(99,102,241,0.5)'
  const inputText = darkMode ? '#ffffff' : '#0f172a'
  const inputPlaceholder = darkMode ? 'rgba(255,255,255,0.2)' : '#cbd5e1'
  const labelText = darkMode ? 'rgba(255,255,255,0.40)' : '#64748b'
  const formCardBg = darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.9)'
  const formCardBorder = darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(226,232,240,0.8)'
  const formCardShadow = darkMode ? 'none' : '0 4px 24px rgba(0,0,0,0.05)'
  const arrowColor = darkMode ? 'rgba(255,255,255,0.2)' : '#cbd5e1'

  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[600px] h-[300px]"
          style={{ opacity: darkMode ? 1 : 0.3, background: 'radial-gradient(ellipse, rgba(99,102,241,0.12) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={`text-sm font-semibold tracking-widest uppercase mb-4 ${sectionLabel}`}>Get In Touch</p>
          <h2 className={`text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1] mb-6 ${textPrimary}`}>
            Let's build
            <span
              className="block text-gradient"
              style={{ backgroundImage: 'linear-gradient(90deg, #6366f1, #06b6d4)' }}
            >
              something.
            </span>
          </h2>
          <p className={`text-xl max-w-lg mx-auto leading-relaxed ${textMuted}`}>
            Open to new opportunities, collaborations, and interesting problems worth solving.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Social Links */}
          <motion.div
            className="w-full lg:w-5/12 flex flex-col gap-4"
            initial={{ opacity: 0, x: -40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {socialLinks.map(({ icon: Icon, label, href, handle, color }) => (
              <motion.a
                key={label}
                href={href}
                target={label !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-5 rounded-2xl transition-all"
                style={{ background: cardBg, border: `1px solid ${cardBorder}`, boxShadow: cardShadow }}
                whileHover={{ x: 4, borderColor: color + '40' }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}12`, border: `1px solid ${color}20` }}
                >
                  <Icon size={20} style={{ color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-medium text-sm ${darkMode ? 'text-white/80' : 'text-slate-700'}`}>{label}</p>
                  <p className={`text-xs font-mono truncate ${textMuted}`}>{handle}</p>
                </div>
                <ArrowUpRight size={14} style={{ color: arrowColor }} className="group-hover:text-indigo-400 transition-colors" />
              </motion.a>
            ))}

            <div
              className="p-5 rounded-2xl mt-4"
              style={{ background: cardBg, border: `1px solid ${cardBorder}`, boxShadow: cardShadow }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className={`text-sm font-medium ${darkMode ? 'text-white/60' : 'text-slate-600'}`}>Currently available</span>
              </div>
              <p className={`text-xs leading-relaxed ${textMuted}`}>
                Open to full-time roles, contract work, and consulting. Response time: &lt;24h.
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="w-full lg:w-7/12"
            initial={{ opacity: 0, x: 40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="p-8 rounded-3xl"
              style={{ background: formCardBg, border: `1px solid ${formCardBorder}`, boxShadow: formCardShadow, backdropFilter: 'blur(20px)' }}
            >
              {sent ? (
                <motion.div
                  className="flex flex-col items-center justify-center py-12 gap-4"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                    <Send size={24} className="text-emerald-400" />
                  </div>
                  <h3 className={`text-xl font-semibold ${textPrimary}`}>Message sent!</h3>
                  <p className={`text-sm text-center ${textMuted}`}>Thanks for reaching out. I'll get back to you within 24 hours.</p>
                  <button
                    onClick={() => setSent(false)}
                    className={`mt-2 text-sm transition-colors ${darkMode ? 'text-white/40 hover:text-white/70' : 'text-slate-400 hover:text-slate-700'}`}
                  >
                    Send another →
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="flex flex-col sm:flex-row gap-4">
                    {[
                      { key: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                      { key: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
                    ].map(field => (
                      <div key={field.key} className="flex-1 flex flex-col gap-2">
                        <label className="text-xs font-medium tracking-wide" style={{ color: labelText }}>{field.label}</label>
                        <input
                          type={field.type}
                          required
                          placeholder={field.placeholder}
                          value={form[field.key]}
                          onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                          style={{
                            background: inputBg,
                            border: `1px solid ${inputBorder}`,
                            color: inputText,
                          }}
                          onFocus={e => { e.target.style.borderColor = inputFocusBorder }}
                          onBlur={e => { e.target.style.borderColor = inputBorder }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium tracking-wide" style={{ color: labelText }}>Message</label>
                    <textarea
                      required
                      rows={6}
                      placeholder="Tell me about your project, role, or just say hello..."
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none"
                      style={{
                        background: inputBg,
                        border: `1px solid ${inputBorder}`,
                        color: inputText,
                      }}
                      onFocus={e => { e.target.style.borderColor = inputFocusBorder }}
                      onBlur={e => { e.target.style.borderColor = inputBorder }}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={sending}
                    className="w-full py-4 rounded-xl font-semibold text-white text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-70"
                    style={{
                      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                      boxShadow: '0 0 30px rgba(99,102,241,0.25)',
                    }}
                    whileHover={{ scale: 1.01, boxShadow: '0 0 50px rgba(99,102,241,0.4)' }}
                    whileTap={{ scale: 0.99 }}
                  >
                    {sending ? (
                      <>
                        <motion.div
                          className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                        />
                        Sending...
                      </>
                    ) : (
                      <>Send Message <Send size={14} /></>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

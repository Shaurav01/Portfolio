'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

interface NavbarProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

export default function Navbar({ activeSection, onSectionChange }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = activeSection !== 'hero'

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          scrolled
            ? 'py-3 bg-white/[0.01] backdrop-blur-md border-white/5 shadow-2xl'
            : 'py-5 bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => onSectionChange('hero')} 
            className="flex items-center gap-2 group cursor-pointer bg-transparent border-none p-0"
          >
            <span className="font-bold text-lg tracking-tight text-foreground sm:block">
              Shaurav <span className="text-primary group-hover:text-primary-light transition-colors duration-300">Kumar</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const id = link.href.replace('#', '')
              const isActive = activeSection === id
              return (
                <button
                  key={link.href}
                  onClick={() => onSectionChange(id)}
                  className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 cursor-pointer bg-transparent border-none ${
                    isActive
                      ? 'text-foreground'
                      : 'text-foreground/40 hover:text-foreground/80'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                </button>
              )
            })}
          </div>
          
          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="/projects/Shaurav_resume.pdf"
              download
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-primary/10 border border-primary/30 rounded-full text-sm font-bold text-primary hover:bg-primary hover:text-white hover:shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)] hover-lift transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Resume
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 glass rounded-lg"
              aria-label="Toggle menu"
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <motion.span
                  animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  className="block h-0.5 bg-foreground rounded-full origin-center"
                />
                <motion.span
                  animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="block h-0.5 bg-foreground rounded-full"
                />
                <motion.span
                  animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  className="block h-0.5 bg-foreground rounded-full origin-center"
                />
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 left-4 right-4 z-40 glass-strong rounded-2xl p-4 md:hidden border border-white/10"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => {
                    onSectionChange(link.href.replace('#', ''))
                    setMenuOpen(false)
                  }}
                  className="px-4 py-3 text-left bg-transparent border-none text-foreground-muted hover:text-foreground hover:bg-white/5 rounded-xl transition-all font-medium cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
              <div className="border-t border-white/10 mt-2 pt-2">
                <a
                  href="/projects/Shaurav_resume.pdf"
                  download
                  className="flex items-center gap-2 px-4 py-3 text-primary font-semibold"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

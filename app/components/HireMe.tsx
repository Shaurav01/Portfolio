'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function HireMe({ onNavigate }: { onNavigate?: (s: string) => void }) {
  const [expanded, setExpanded] = useState(false)
  const visible = true // Always visible in the new non-scrolling section layout

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="fixed bottom-8 right-6 z-50 flex flex-col items-end gap-3"
        >
          {/* Expanded Options */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-2 items-end"
              >
                <a
                  href="mailto:shauravkumar@example.com"
                  className="flex items-center gap-2 px-4 py-2.5 glass-strong rounded-xl text-sm font-medium text-foreground hover:text-primary border border-white/10 hover:border-primary/30 transition-all hover-lift"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Email Me
                </a>
                <a
                  href="/resume.pdf"
                  download
                  className="flex items-center gap-2 px-4 py-2.5 glass-strong rounded-xl text-sm font-medium text-foreground hover:text-accent border border-white/10 hover:border-accent/30 transition-all hover-lift"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Resume
                </a>
                <button
                  onClick={() => {
                    onNavigate?.('contact')
                    setExpanded(false)
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 glass-strong rounded-xl text-sm font-medium text-foreground hover:text-success border border-white/10 hover:border-success/30 transition-all hover-lift cursor-pointer bg-transparent border-none p-0"
                >
                  <div className="flex items-center gap-2 px-4 py-2.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    Contact Form
                  </div>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Button */}
          <motion.button
            onClick={() => setExpanded(!expanded)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative flex items-center gap-2 px-5 py-3.5 bg-gradient-to-r from-primary to-accent text-white rounded-2xl font-bold shadow-glow hover:shadow-glow-accent transition-all duration-300 group cursor-pointer border-none"
          >
            {/* Pulse Ring */}
            <span className="absolute inset-0 rounded-2xl bg-primary/30 animate-ping opacity-30" />

            <div className="w-2 h-2 bg-white rounded-full animate-pulse relative z-10" />
            <span className="relative z-10">Hire Me</span>
            <motion.svg
              animate={{ rotate: expanded ? 45 : 0 }}
              transition={{ duration: 0.2 }}
              className="w-4 h-4 relative z-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </motion.svg>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

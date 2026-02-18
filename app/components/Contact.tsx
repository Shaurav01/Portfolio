'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FadeIn, MagneticButton, StaggerContainer, StaggerItem } from './MotionWrappers'

const contactLinks = [
  {
    label: 'Email',
    value: 'shaurav.works@gmail.com',
    href: 'mailto:shaurav.works@gmail.com',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    gradient: 'from-red-500/20 to-orange-500/20',
    border: 'border-red-500/20',
    accent: 'text-red-400',
  },
  {
    label: 'LinkedIn',
    value: 'shaurav-kumar',
    href: 'https://www.linkedin.com/in/shaurav-kumar/',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    gradient: 'from-blue-500/20 to-blue-600/20',
    border: 'border-blue-500/20',
    accent: 'text-blue-400',
  },
  {
    label: 'GitHub',
    value: 'Shaurav01',
    href: 'https://github.com/Shaurav01',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    gradient: 'from-gray-500/20 to-gray-600/20',
    border: 'border-gray-500/20',
    accent: 'text-gray-400',
  },
  {
    label: 'LeetCode',
    value: 'Shaurav Kumar',
    href: 'https://leetcode.com/u/0DfH6Xj2vw/',
    icon: (
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png" 
        alt="LeetCode"
        className="w-6 h-6 invert brightness-0"
      />
    ),
    gradient: 'from-yellow-500/20 to-orange-500/20',
    border: 'border-yellow-500/20',
    accent: 'text-yellow-500',
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate sending — replace with actual API call
    await new Promise(res => setTimeout(res, 1500))
    setStatus('sent')
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <section id="contact" className="min-h-full w-full flex items-center justify-center py-20 px-6 bg-surface/30 relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Contact Info */}
          <FadeIn delay={0.1}>
            <div className="space-y-10 flex flex-col items-center text-center">
              <div className="flex flex-col items-center">
                <h2 className="text-headline mb-4">Contact Me</h2>
              </div>

              <div className="w-full max-w-md">
                <StaggerContainer staggerDelay={0.1} className="flex flex-col gap-6">
                  {contactLinks.map((link, idx) => (
                    <StaggerItem key={idx}>
                      <a
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className={`flex items-center gap-6 p-5 glass-strong rounded-2xl border ${link.border} hover-lift transition-smooth group`}
                      >
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${link.gradient} flex items-center justify-center ${link.accent} flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          {link.icon}
                        </div>
                        <div>
                          <p className={`text-lg font-semibold ${link.accent} group-hover:underline`}>{link.value}</p>
                        </div>
                        <svg className="w-5 h-5 text-foreground-subtle ml-auto opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </div>
          </FadeIn>

          {/* Right — Contact Form */}
          <FadeIn delay={0.2} direction="left">
            <div className="flex justify-center w-full">
              <form onSubmit={handleSubmit} className="glass-strong p-8 rounded-3xl space-y-6 w-full max-w-lg">
                <h3 className="text-xl font-bold mb-6 text-center">Send a Message</h3>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-foreground-subtle mb-2 font-medium">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-surface border border-white/10 rounded-xl text-foreground placeholder-foreground-subtle focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-foreground-subtle mb-2 font-medium">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-surface border border-white/10 rounded-xl text-foreground placeholder-foreground-subtle focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-foreground-subtle mb-2 font-medium">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-surface border border-white/10 rounded-xl text-foreground placeholder-foreground-subtle focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm text-foreground-subtle mb-2 font-medium">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-surface border border-white/10 rounded-xl text-foreground placeholder-foreground-subtle focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all resize-none"
                />
              </div>

              <MagneticButton>
                <button
                  type="submit"
                  disabled={status === 'sending' || status === 'sent'}
                  className="w-full py-4 bg-primary text-white rounded-xl font-semibold hover-glow transition-smooth flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {status === 'sending' ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      />
                      Sending...
                    </>
                  ) : status === 'sent' ? (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Message Sent! ✨
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </>
                  )}
                </button>
              </MagneticButton>
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

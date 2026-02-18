'use client'

import { motion } from 'framer-motion'
import { FadeIn, StaggerContainer, StaggerItem } from './MotionWrappers'

const achievements = [
  {
    type: 'certification',
    icon: '🏅',
    title: 'Full-Stack Web Development',
    issuer: 'Udemy / Coursera',
    year: '2023',
    gradient: 'from-yellow-500/20 to-orange-500/20',
    border: 'border-yellow-500/20',
    accent: 'text-yellow-400',
    description: 'Completed comprehensive full-stack development course covering React, Node.js, MongoDB, and deployment.',
  },
  {
    type: 'certification',
    icon: '☁️',
    title: 'Cloud Fundamentals',
    issuer: 'AWS / Google Cloud',
    year: '2023',
    gradient: 'from-blue-500/20 to-sky-500/20',
    border: 'border-blue-500/20',
    accent: 'text-blue-400',
    description: 'Learned cloud computing fundamentals including deployment, storage, and serverless architecture.',
  },
  {
    type: 'project',
    icon: '🚀',
    title: 'FoodieHub — Capstone Project',
    issuer: 'MAKAUT University',
    year: '2024',
    gradient: 'from-green-500/20 to-emerald-500/20',
    border: 'border-green-500/20',
    accent: 'text-green-400',
    description: 'Built a production-ready multi-tenant food delivery platform as final year project — full-stack with real-time features.',
  },
  {
    type: 'achievement',
    icon: '💡',
    title: 'Open Source Contributor',
    issuer: 'GitHub',
    year: '2023',
    gradient: 'from-purple-500/20 to-violet-500/20',
    border: 'border-purple-500/20',
    accent: 'text-purple-400',
    description: 'Contributed to open source projects and maintained personal repositories with 100+ commits.',
  },
]

const stats = [
  { value: '5+', label: 'Projects Built', icon: '🛠️' },
  { value: '1.3+', label: 'Years Experience', icon: '📅' },
  { value: '100+', label: 'GitHub Commits', icon: '🐙' },
  { value: '∞', label: 'Problems Solved', icon: '🧠' },
]

export default function Achievements() {
  return (
    <section id="achievements" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="mb-16">
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Recognition & Milestones</p>
            <h2 className="text-headline mb-4">Achievements</h2>
            <p className="text-xl text-foreground-muted max-w-2xl">
              Certifications, notable projects, and milestones that mark my growth as a developer.
            </p>
          </div>
        </FadeIn>

        {/* Stats Row */}
        <FadeIn delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="glass-strong p-6 rounded-2xl text-center hover-lift transition-smooth group"
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-gradient mb-1">{stat.value}</div>
                <div className="text-sm text-foreground-subtle">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </FadeIn>

        {/* Achievement Cards */}
        <StaggerContainer staggerDelay={0.12}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((item, idx) => (
              <StaggerItem key={idx}>
                <div className={`glass-strong p-6 rounded-3xl h-full border ${item.border} hover-lift transition-smooth group spotlight`}>
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-3xl mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    {item.icon}
                  </div>

                  {/* Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-semibold uppercase tracking-wider ${item.accent}`}>
                      {item.type}
                    </span>
                    <span className="text-xs text-foreground-subtle">{item.year}</span>
                  </div>

                  <h3 className="text-lg font-bold text-foreground mb-1">{item.title}</h3>
                  <p className={`text-sm font-medium mb-3 ${item.accent}`}>{item.issuer}</p>
                  <p className="text-sm text-foreground-muted leading-relaxed">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>

        {/* Note */}
        <FadeIn delay={0.4}>
          <div className="mt-12 p-6 glass rounded-2xl border border-primary/10 text-center">
            <p className="text-foreground-muted text-sm">
              🎯 <span className="text-foreground font-semibold">Currently pursuing</span> more certifications in cloud architecture and advanced React patterns.
              Always learning, always building.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

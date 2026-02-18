'use client'

import { motion } from 'framer-motion'
import { FadeIn, StaggerContainer, StaggerItem } from './MotionWrappers'

const education = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Budge budge institute of technology (MAKAUT)',
    duration: '2021 – 2026',
    status: 'Completed',
    statusColor: 'bg-emerald-500/20 text-emerald-400',
    icon: '🎓',
    coursework: [
      'Data Structures & Algorithms',
      'Database Management (DBMS)',
      'Operating Systems (OS)',
      'Computer Networks',
      'Software Engineering',
      'Object Oriented Programming',
    ],
  },
  {
    degree: 'Higher Secondary (Class XII)',
    institution: 'WBCHSE',
    duration: '2019 – 2021',
    status: 'Completed',
    statusColor: 'bg-blue-500/20 text-blue-400',
    icon: '📚',
    coursework: ['Physics', 'Maths', 'Chemistry'],
  },
  {
    degree: 'Secondary Education (Class X)',
    institution: 'WBBSE',
    duration: '2013 – 2019',
    status: 'Completed',
    statusColor: 'bg-blue-500/20 text-blue-400',
    icon: '📚',
    coursework: ['Mathematics', 'Science', 'Social Studies', 'History & Geography'],
  },
]

export default function Education() {
  return (
    <section id="education" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="mb-16 text-center">
            <h2 className="text-headline mb-4">Education</h2>
          </div>
        </FadeIn>

        <StaggerContainer staggerDelay={0.2}>
          <div className="space-y-8">
            {education.map((edu, idx) => (
              <StaggerItem key={idx}>
                <div className="glass-strong p-8 rounded-3xl hover-lift transition-smooth group spotlight relative overflow-hidden">
                  {/* Background Accent */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full pointer-events-none" />

                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="text-2xl font-bold text-foreground">{edu.degree}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${edu.statusColor}`}>
                          {edu.status}
                        </span>
                      </div>
                      <p className="text-foreground-muted font-medium">{edu.institution}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-foreground-subtle font-medium">{edu.duration}</p>
                    </div>
                  </div>

                  {/* Coursework Section */}
                  <div className="pt-6 border-t border-white/5">
                    <p className="text-xs font-semibold text-foreground-subtle uppercase tracking-wider mb-4">
                      Relevant Coursework
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-3 py-1 bg-surface rounded-lg text-xs text-foreground-subtle font-medium border border-white/5"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      </div>
    </section>
  )
}

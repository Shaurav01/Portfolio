'use client'

import { motion } from 'framer-motion'
import { FadeIn, StaggerContainer, StaggerItem } from './MotionWrappers'

const experiences = [
  {
    role: 'Full Stack Web Development Intern',
    company: 'Ardent Computech Pvt. Ltd.',
    duration: 'June 2025 – Aug 2025',
    type: 'MERN Stack Development',
    badge: 'Internship',
    badgeColor: 'bg-emerald-500/20 text-emerald-400',
    highlights: [
      'Architected "TalentGrid" Job Portal: Engineered a scalable full-stack ecosystem with secure authentication, RBAC, and end-to-end job lifecycle management.',
      'Optimized Backend Architecture: Developed 10+ RESTful APIs and refined MongoDB schemas, achieving a 30% boost in overall data retrieval performance.',
      'Developed Modular UI Library: Built 15+ highly responsive, reusable React/Tailwind components, significantly improving UX consistency and session retention.',
      'Maintained High Engineering Standards: Applied modular architecture and Git-based workflows, ensuring production-ready code quality and seamless team collaboration.',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'Redux', 'JWT'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="mb-16 text-center">
            <h2 className="text-headline mb-4">Experience</h2>
          </div>
        </FadeIn>

        <StaggerContainer staggerDelay={0.2}>
          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <StaggerItem key={idx}>
                <div className="glass-strong p-8 rounded-3xl hover-lift transition-smooth group spotlight relative overflow-hidden">
                  {/* Background Accent */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full pointer-events-none" />

                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="text-2xl font-bold text-foreground">{exp.role}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${exp.badgeColor}`}>
                          {exp.badge}
                        </span>
                      </div>
                      <p className="text-foreground-muted font-medium">{exp.company}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-foreground-subtle font-medium">{exp.duration}</p>
                      <p className="text-xs text-foreground-subtle mt-1">{exp.type}</p>
                    </div>
                  </div>

                  {/* Timeline Highlights */}
                  <ul className="space-y-3 mb-6">
                    {exp.highlights.map((point, hIdx) => (
                      <motion.li
                        key={hIdx}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: hIdx * 0.07, duration: 0.4 }}
                        className="flex items-start gap-3 text-foreground-muted"
                      >
                        <span className="text-primary mt-1 flex-shrink-0">▸</span>
                        <span className="leading-relaxed">{point}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Tech Used */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    {exp.tech.map((t) => (
                      <span key={t} className="px-3 py-1 bg-surface rounded-lg text-xs text-foreground-subtle font-medium">
                        {t}
                      </span>
                    ))}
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

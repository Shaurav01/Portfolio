'use client'

import { motion } from 'framer-motion'
import { FadeIn, StaggerContainer, StaggerItem } from './MotionWrappers'

export default function Journey() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <div className="mb-20">
            <h2 className="text-headline mb-4">Journey</h2>
            <p className="text-xl text-foreground-muted">Key milestones in my development career</p>
          </div>
        </FadeIn>

        <StaggerContainer staggerDelay={0.2}>
          <div className="space-y-12">
            {[
              {
                year: '2024-Present',
                title: 'Senior Full-Stack Engineer',
                company: 'Freelance',
                highlights: [
                  'Built 15+ production applications for startups and enterprises',
                  'Specialized in scalable architecture and performance optimization',
                  'Mentored junior developers on best practices'
                ]
              },
              {
                year: '2022-2024',
                title: 'Full-Stack Developer',
                company: 'Tech Startup',
                highlights: [
                  'Led development of core product features serving 10k+ users',
                  'Reduced API response time by 60% through optimization',
                  'Implemented CI/CD pipeline reducing deployment time by 80%'
                ]
              },
              {
                year: '2021-2022',
                title: 'Frontend Developer',
                company: 'Digital Agency',
                highlights: [
                  'Developed responsive web applications for 20+ clients',
                  'Mastered React, TypeScript, and modern frontend tooling',
                  'Collaborated with designers to implement pixel-perfect UIs'
                ]
              }
            ].map((milestone, idx) => (
              <StaggerItem key={idx}>
                <div className="relative pl-8 border-l-2 border-primary/30">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2, type: 'spring', stiffness: 200 }}
                    className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gradient-to-r from-primary to-accent"
                  />
                  <div className="mb-2">
                    <span className="text-sm text-foreground-subtle font-medium">{milestone.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-1">{milestone.title}</h3>
                  <p className="text-foreground-muted mb-4">{milestone.company}</p>
                  <ul className="space-y-2">
                    {milestone.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-3 text-foreground-muted">
                        <span className="text-primary mt-1">▸</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      </div>
    </section>
  )
}

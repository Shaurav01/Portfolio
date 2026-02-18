'use client'

import { motion } from 'framer-motion'
import { FadeIn } from './MotionWrappers'

export default function About() {
  return (
    <section id="about" className="py-32 px-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute -top-[10%] -right-[10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-[10%] -left-[10%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-display text-gradient mb-6">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>
        </FadeIn>

        <div className="space-y-8">
          {/* ── 1. MAIN BIO BOX ── */}
          <FadeIn delay={0.1}>
            <div className="glass-strong p-8 md:p-12 rounded-[2.5rem] border-white/5 hover:border-white/10 transition-smooth relative overflow-hidden shadow-2xl">
              {/* Decorative Quote Mark */}
              <div className="absolute -top-6 -left-6 text-[12rem] text-primary/5 select-none pointer-events-none font-serif italic">
                "
              </div>

              <div className="relative z-10">
                <p className="text-headline-sm md:text-headline leading-tight text-foreground mb-10 font-medium">
                  I'm <span className="text-gradient font-bold underline decoration-primary/30 underline-offset-8">Shaurav</span>, 
                  a <span className="text-foreground">B.Tech CSE graduate</span> focused on full-stack web development.
                </p>
                
                <div className="space-y-6 text-lg text-foreground-muted leading-relaxed">
                  <p>
                    I work primarily with technologies like <span className="text-foreground font-semibold">React, JavaScript/TypeScript</span>, and I enjoy creating clean, responsive user interfaces backed by scalable logic.
                  </p>
                  <p>
                    During my graduation, I gained <span className="text-foreground font-semibold underline decoration-white/10 decoration-wavy underline-offset-4">practical industry exposure</span> by working as a web developer, where I contributed to real projects and strengthened my problem-solving approach.
                  </p>
                  <p>
                    My goal is to build impactful digital products that combine <span className="text-foreground font-medium">strong engineering practices</span> with thoughtful design, while continuously learning and adapting to evolving web technologies.
                  </p>
                </div>
              </div>

              {/* Mindset Footer */}
              <div className="mt-12 pt-8 border-t border-white/5 flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent p-[1px] shadow-glow">
                    <div className="w-full h-full rounded-full bg-surface-elevated flex items-center justify-center text-sm font-bold text-foreground">
                      SK
                    </div>
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Shaurav Kumar</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {['Next.js', 'React', 'JavaScript', 'Node.js'].map((tech) => (
                    <span key={tech} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-tight text-foreground-muted">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <blockquote className="hidden lg:block max-w-[250px] text-right text-xs italic text-foreground-subtle leading-loose">
                  "I don't just write code — I build solutions that deliver real value."
                </blockquote>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

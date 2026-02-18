'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FadeIn, MagneticButton } from './MotionWrappers'

const techStack = [
  { name: 'HTML', icon: 'https://cdn.simpleicons.org/html5/E34F26' },
  { name: 'CSS', icon: 'https://1000logos.net/wp-content/uploads/2020/09/CSS-Logo.png' },
  { name: 'JavaScript', icon: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
  { name: 'React', icon: 'https://cdn.simpleicons.org/react/61DAFB' },
  { name: 'Next.js', icon: 'https://cdn.simpleicons.org/nextdotjs/white' },
  { name: 'TypeScript', icon: 'https://cdn.simpleicons.org/typescript/3178C6' },
  { name: 'Node.js', icon: 'https://cdn.simpleicons.org/nodedotjs/339933' },
  { name: 'Express', icon: 'https://cdn.simpleicons.org/express/white' },
  { name: 'MongoDB', icon: 'https://cdn.simpleicons.org/mongodb/47A248' },
  { name: 'PostgreSQL', icon: 'https://cdn.simpleicons.org/postgresql/4169E1' },
  { name: 'Tailwind', icon: 'https://cdn.simpleicons.org/tailwindcss/06B6D4' },
  { name: 'Redux', icon: 'https://cdn.simpleicons.org/redux/764ABC' },
  { name: 'Git', icon: 'https://cdn.simpleicons.org/git/F05032' },
  { name: 'Python', icon: 'https://cdn.simpleicons.org/python/3776AB' },
  { name: 'C++', icon: 'https://cdn.simpleicons.org/cplusplus/00599C' },
]

function SkillRow({ skills, direction = 1, speed = 20 }: { skills: typeof techStack, direction?: 1 | -1, speed?: number }) {
  const [isPaused, setIsPaused] = useState(false)

  return (
    <div 
      className="relative flex overflow-hidden py-1 group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <motion.div
        animate={{
          x: direction === 1 ? [0, -50 + '%'] : [-50 + '%', 0],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ display: 'flex', gap: '0.75rem', minWidth: 'fit-content' }}
        className={isPaused ? "[animation-play-state:paused]" : ""}
      >
        {/* Quadruple the items for a smooth loop */}
        {[...skills, ...skills, ...skills, ...skills].map((tech, idx) => (
          <span
            key={`${tech.name}-${idx}`}
            className="flex items-center gap-3 text-[10px] md:text-xs text-foreground-muted hover:text-foreground transition-all duration-300 cursor-default px-5 py-2.5 rounded-xl hover:bg-white/5 shadow-sm group/skill shrink-0"
          >
            <img 
              src={tech.icon} 
              alt={tech.name} 
              className="w-4 h-4 md:w-5 md:h-5 object-contain filter grayscale group-hover/skill:grayscale-0 transition-all duration-300 shrink-0" 
            />
            <span className="font-semibold tracking-wide">{tech.name}</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export default function Hero({ onNavigate }: { onNavigate?: (s: string) => void }) {
  return (
    <section
      id="hero"
      className="relative w-full h-full min-h-[100dvh] flex flex-col justify-center overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5 -z-10" />
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full py-20 lg:py-0">
        <div className="grid lg:grid-cols-2 items-center gap-6 lg:gap-12">

          {/* ── LEFT COLUMN: Text Block ── */}
          <div className="flex flex-col justify-center order-2 lg:order-1 text-center lg:text-left items-center lg:items-start max-w-2xl mx-auto lg:mx-0">



            {/* Main Heading */}
            <FadeIn delay={0.1}>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
                Hi, I'm{' '}
                <span className="text-gradient">Shaurav</span>
              </h1>
            </FadeIn>

            {/* Value Prop */}
            <FadeIn delay={0.18}>
              <p className="text-base md:text-xl text-foreground-muted mb-10 leading-relaxed lg:max-w-xl">
                I craft <span className="text-foreground font-semibold">high-performance web applications</span> that 
                bridge the gap between technical complexity and intuitive design.
              </p>
            </FadeIn>

            {/* Tech Stack Marquee Lines */}
            <FadeIn delay={0.4} className="w-full max-w-lg md:max-w-xl">
              <div className="space-y-4 mt-6 mask-fade-edges">
                 <SkillRow skills={techStack.slice(0, 5)} direction={1} speed={25} />
                 <SkillRow skills={techStack.slice(5, 10)} direction={-1} speed={30} />
                 <SkillRow skills={techStack.slice(10, 15)} direction={1} speed={28} />
              </div>
            </FadeIn>
          </div>

          {/* ── RIGHT COLUMN: Avatar Visual ── */}
          <FadeIn delay={0.25} direction="up" className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[240px] md:max-w-[320px] aspect-square">
              {/* Animated Glow Rings */}
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-[60px] animate-pulse -z-10" />
              
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="w-full h-full relative"
              >
                {/* Main Avatar Container */}
                <div className="w-full h-full rounded-full glass-strong flex items-center justify-center overflow-hidden relative group border border-white/10 shadow-3xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5" />
                  <div className="relative z-10 text-7xl md:text-8xl select-none filter drop-shadow-3xl">
                    👨‍💻
                  </div>
                  
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                </div>

                {/* Floating Meta Badge */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-2 -right-2 md:bottom-2 md:right-2 px-4 py-2 glass-strong rounded-2xl border border-success/20 shadow-glow backdrop-blur-xl"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 bg-success rounded-full animate-pulse shadow-[0_0_12px_rgba(34,197,94,0.8)]" />
                    <span className="text-[10px] md:text-xs font-black text-success uppercase tracking-widest leading-none">
                      Open to work
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

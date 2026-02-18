'use client'

import { motion } from 'framer-motion'
import { FadeIn, StaggerContainer, StaggerItem } from './MotionWrappers'
import Image from 'next/image'

const projects = [
  {
    title: 'FoodieHub',
    description: 'A comprehensive multi-tenant food delivery platform with real-time tracking.',
    tech: ['MERN Stack', 'Tailwind CSS', 'JWT', 'Cloudinary'],
    type: 'LIVE',
    link: 'https://foodiehub-one.vercel.app/',
    thumbnail: '/projects/Foodiehub.png',
    accent: 'primary',
  },
  {
    title: 'NexaAI',
    description: 'Next-generation AI-powered productivity tool for modern workflows.',
    tech: ['Next.js', 'OpenAI', 'TypeScript', 'Tailwind'],
    type: 'LIVE',
    link: 'https://nexaai-murex.vercel.app/',
    thumbnail: '/projects/Nexaai.png',
    accent: 'primary',
  },
  {
    title: 'TalentGrid',
    description: 'Enterprise-grade recruitment platform with advanced candidate matching.',
    tech: ['MERN Stack', 'Redux', 'AWS', 'Docker'],
    type: 'LIVE',
    link: 'https://job-portal-three-mocha.vercel.app/',
    thumbnail: '/projects/talengrid.png',
    accent: 'emerald',
  },
  {
    title: 'Estate Website',
    description: 'Premium luxury real estate platform with high-end property listings.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    type: 'CODE',
    link: 'https://github.com/Shaurav01/Estate-website',
    thumbnail: '/projects/estate.png',
    accent: 'slate',
  },
  {
    title: 'Image Gallery',
    description: 'Photography portfolio with a creative masonry layout and smooth transitions.',
    tech: ['HTML', 'CSS'],
    type: 'CODE',
    link: 'https://github.com/Shaurav01/Image-gallery',
    thumbnail: '/projects/image gallery.png',
    accent: 'slate',
  },
]

export default function FeaturedWork() {
  return (
    <section id="work" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Featured <span className="text-primary italic">Projects</span>
            </h2>
            <div className="w-20 h-1.5 bg-primary rounded-full"></div>
          </div>
        </FadeIn>

        <StaggerContainer staggerDelay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <StaggerItem key={index}>
                <motion.div
                  whileHover={{ 
                    y: -10,
                    scale: 1.02,
                    transition: { duration: 0.3, ease: 'easeOut' }
                  }}
                  className={`group relative h-full flex flex-col rounded-3xl overflow-hidden transition-all duration-500
                    ${project.type === 'LIVE' 
                      ? 'glass-strong border-white/10 hover:border-primary/50 hover:shadow-[0_20px_50px_rgba(var(--primary-rgb),0.15)]' 
                      : 'bg-white/5 border border-white/10 hover:border-white/20 hover:shadow-2xl'
                    }`}
                >


                  {/* Image/Preview */}
                  <div className="relative aspect-video overflow-hidden bg-white/5">
                    {project.thumbnail ? (
                      <Image
                        src={project.thumbnail}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-white/5 to-transparent">
                        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
                          <svg className="w-8 h-8 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold italic">Preview Coming Soon</span>
                      </div>
                    )}
                    <div className={`absolute inset-0 bg-gradient-to-br transition-opacity duration-500 opacity-20 group-hover:opacity-40
                      ${project.type === 'LIVE' 
                        ? 'from-primary/40 to-accent/40' 
                        : 'from-slate-500/20 to-slate-900/40'
                      }`} 
                    />
                    {/* Glass Overlay on Hover */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>

                  {/* Content */}
                  <div className="p-7 flex flex-col flex-1">
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-foreground-muted text-sm leading-relaxed mb-6 flex-1">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((tag) => (
                        <span 
                          key={tag} 
                          className="px-2.5 py-1 text-[10px] font-medium rounded-lg bg-white/5 border border-white/10 text-foreground-subtle"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Button */}
                    <a 
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center w-full py-4 rounded-2xl font-bold text-sm tracking-wide transition-all duration-300
                        ${project.type === 'LIVE'
                          ? 'bg-primary text-white hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20'
                          : 'glass text-white hover:bg-white hover:text-black'
                        }`}
                    >
                      {project.type === 'LIVE' ? (
                        'Live'
                      ) : (
                        <>
                          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                          </svg>
                          Code
                        </>
                      )}
                      <svg 
                        className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      </div>
    </section>
  )
}

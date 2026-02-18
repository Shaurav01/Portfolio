'use client'

import { motion } from 'framer-motion'
import { FadeIn, StaggerContainer, StaggerItem } from './MotionWrappers'

const skillCategories = [
  {
    title: 'Frontend',
    icon: '🎨',
    gradient: 'from-purple-500/20 to-pink-500/20',
    border: 'border-purple-500/20',
    accent: 'text-purple-400',
    skills: [
      { name: 'JavaScript', icon: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
      { name: 'React.js', icon: 'https://cdn.simpleicons.org/react/61DAFB' },
      { name: 'Next.js', icon: 'https://cdn.simpleicons.org/nextdotjs/white' },
      { name: 'TypeScript', icon: 'https://cdn.simpleicons.org/typescript/3178C6' },
      { name: 'Tailwind CSS', icon: 'https://cdn.simpleicons.org/tailwindcss/06B6D4' },
      { name: 'Framer Motion', icon: 'https://cdn.simpleicons.org/framer/0055FF' },
      { name: 'HTML5', icon: 'https://cdn.simpleicons.org/html5/E34F26' },
      { name: 'CSS3', icon: 'https://1000logos.net/wp-content/uploads/2020/09/CSS-Logo.png' },
    ],
  },
  {
    title: 'Backend',
    icon: '⚙️',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    border: 'border-blue-500/20',
    accent: 'text-blue-400',
    skills: [
      { name: 'Node.js', icon: 'https://cdn.simpleicons.org/nodedotjs/339933' },
      { name: 'Express.js', icon: 'https://cdn.simpleicons.org/express/white' },
      { name: 'REST APIs', icon: '🔗' },
      { name: 'MongoDB', icon: 'https://cdn.simpleicons.org/mongodb/47A248' },
      { name: 'PostgreSQL', icon: 'https://cdn.simpleicons.org/postgresql/4169E1' },
      { name: 'Firebase', icon: 'https://cdn.simpleicons.org/firebase/FFCA28' },
    ],
  },
  {
    title: 'Programming',
    icon: '💻',
    gradient: 'from-green-500/20 to-emerald-500/20',
    border: 'border-green-500/20',
    accent: 'text-green-400',
    skills: [
      { name: 'JavaScript', icon: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
      { name: 'TypeScript', icon: 'https://cdn.simpleicons.org/typescript/3178C6' },
      { name: 'Python', icon: 'https://cdn.simpleicons.org/python/3776AB' },
      { name: 'C / C++', icon: 'https://cdn.simpleicons.org/cplusplus/00599C' },
      { name: 'SQL', icon: 'https://cdn.simpleicons.org/postgresql/4169E1' },
    ],
  },
  {
    title: 'Tools & Others',
    icon: '🛠️',
    gradient: 'from-orange-500/20 to-amber-500/20',
    border: 'border-orange-500/20',
    accent: 'text-orange-400',
    skills: [
      { name: 'Git & GitHub', icon: 'https://cdn.simpleicons.org/github/white' },
      { name: 'VS Code', icon: 'https://raw.githubusercontent.com/microsoft/vscode/main/resources/linux/code.png' },
      { name: 'Render', icon: 'https://cdn.simpleicons.org/render/white' },
      { name: 'Postman', icon: 'https://cdn.simpleicons.org/postman/FF6C37' },
      { name: 'Vercel / Netlify', icon: 'https://cdn.simpleicons.org/vercel/white' },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6 bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="mb-16">
            <h2 className="text-headline">Tech Stack</h2>
          </div>
        </FadeIn>

        <StaggerContainer staggerDelay={0.12}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((cat, idx) => (
              <StaggerItem key={idx}>
                <div className={`glass-strong p-6 rounded-3xl h-full border ${cat.border} hover-lift transition-smooth group spotlight`}>
                  {/* Header */}
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    {cat.icon}
                  </div>
                  <h3 className={`text-lg font-bold mb-5 ${cat.accent}`}>{cat.title}</h3>

                  {/* Skills Grid */}
                  <div className="space-y-3">
                    {cat.skills.map((skill, sIdx) => (
                      <motion.div
                        key={sIdx}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.05 + sIdx * 0.05, duration: 0.4 }}
                        className="flex items-center gap-3 group/skill"
                      >
                        <div className="w-5 h-5 flex-shrink-0 flex items-center justify-center">
                          {skill.icon.startsWith('http') ? (
                            <img src={skill.icon} alt={skill.name} className="w-full h-full object-contain" />
                          ) : (
                            <span className="text-lg">{skill.icon}</span>
                          )}
                        </div>
                        <span className="text-sm text-foreground-muted group-hover/skill:text-foreground transition-colors font-medium">
                          {skill.name}
                        </span>
                      </motion.div>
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

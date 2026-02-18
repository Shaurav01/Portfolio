'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Navbar,
  Hero,
  About,
  FeaturedWork,
  Skills,
  Experience,
  Education,
  Achievements,
  Contact,
  HireMe,
  WelcomeScreen,
} from './components'

const sections = {
  hero: Hero,
  about: About,
  skills: Skills,
  work: FeaturedWork,
  experience: Experience,
  education: Education,
  achievements: Achievements,
  contact: Contact,
}

export default function Home() {
  const [showWelcome, setShowWelcome] = useState(true)
  const [activeSection, setActiveSection] = useState('hero')

  const handleWelcomeDone = () => {
    setShowWelcome(false)
  }

  const ActiveComponent = sections[activeSection as keyof typeof sections] || Hero

  return (
    <>
      {/* Welcome / Intro Screen */}
      {showWelcome && <WelcomeScreen onComplete={handleWelcomeDone} />}

      {/* Main Container — No global scrolling */}
      <div
        className="fixed inset-0 bg-background overflow-hidden noise-overlay flex flex-col"
        style={{
          visibility: showWelcome ? 'hidden' : 'visible',
          opacity: showWelcome ? 0 : 1,
          transition: 'opacity 0.6s ease',
        }}
      >
        {/* Sticky UI Elements */}
        <Navbar 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />

        {/* Section Switcher Area */}
        <main className="flex-1 relative overflow-hidden flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ 
                duration: 0.4, 
                ease: [0.4, 0, 0.2, 1] 
              }}
              className={`flex-1 w-full overflow-x-hidden flex flex-col ${
                activeSection === 'hero' ? 'overflow-y-hidden' : 'overflow-y-auto'
              }`}
            >
              <ActiveComponent onNavigate={setActiveSection} />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </>
  )
}

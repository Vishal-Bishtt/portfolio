import { useState } from 'react'
import Elias from '@/components/ui/elias-author-hero'
import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'

const isCapture = () => typeof window !== 'undefined' && /[?&]capture=1/.test(window.location.search)

export default function App() {
  const [capture] = useState(isCapture)
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)

  return (
    <main className='min-h-screen bg-[#f6f4f0] text-[#171412]'>
      <Elias
        as='div'
        reducedMotion={capture ? true : undefined}
        brand={{ name: 'VB', href: '#top' }}
        navLinks={{
          left: [
            { label: 'Home', href: '#top', active: true },
            { label: 'About', href: '#about' }
          ],
          right: [
            { label: 'Projects', href: '#projects' },
            { label: 'Skills', href: '#skills' }
          ]
        }}
        navCta={{ label: 'Contact', href: '#contact' }}
        name={{ first: 'Vishal', last: 'Bisht' }}
        intro={{
          roles: ['Backend', 'Full-Stack'],
          headline: ['Building reliable systems', 'and thoughtful digital', 'experiences.'],
          description:
            'Computer Science student focused on backend engineering with Java, Spring Boot, Node.js, PostgreSQL, and React — building clean, practical systems.'
        }}
        portrait={{
          src: '/images/vishal-portrait-v2.png',
          width: 896,
          height: 1136,
          alt: 'Portrait of Vishal Bisht'
        }}
      />

      <AboutSection />
      <ProjectsSection
        selectedProjectId={selectedProjectId}
        onSelectProject={setSelectedProjectId}
      />
      <SkillsSection />
      <ContactSection />
    </main>
  )
}

import { useCallback, useState } from 'react'
import Elias from '@/components/ui/elias-author-hero'
import type { EliasBook } from '@/components/ui/elias-author-hero'
import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { HERO_BOOKS, HERO_LETTER, PORTFOLIO_PROJECTS } from './data/portfolio'

const isCapture = () => typeof window !== 'undefined' && /[?&]capture=1/.test(window.location.search)

export default function App() {
  const [capture] = useState(isCapture)
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)

  const handleSelectHeroBook = useCallback((book: EliasBook) => {
    const match = PORTFOLIO_PROJECTS.find(project => project.title === book.title)
    if (match) {
      setSelectedProjectId(match.id)
    }
  }, [])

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
        navStatus={{ label: 'Currently building', detail: 'HackCheck' }}
        name={{ first: 'Vishal', last: 'Bisht' }}
        intro={{
          roles: ['Computer Science Student', 'Backend Developer', 'Full-Stack Developer'],
          headline: ['Building reliable systems', 'and thoughtful digital', 'experiences.'],
          description:
            'I am a Computer Science student focused on backend engineering. I work with Java, Spring Boot, Node.js, Express, PostgreSQL and React, and enjoy building practical products with clean architecture.'
        }}
        portrait={{
          src: '/images/vishal-portrait-v2.png',
          width: 896,
          height: 1136,
          alt: 'Portrait of Vishal Bisht'
        }}
        books={HERO_BOOKS}
        bookCard={{ href: '#projects', open: 'Explore', close: 'Close and show the next project', folio: '01' }}
        onSelectBook={handleSelectHeroBook}
        letter={HERO_LETTER}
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

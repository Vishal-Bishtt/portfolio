import { Fragment, useEffect, useState } from 'react'
import { ArrowUpRightIcon, XIcon } from 'lucide-react'
import { PORTFOLIO_PROJECTS } from '../data/portfolio'
import type { PortfolioProject, ProjectCategory } from '../data/portfolio'

const FILTERS: Array<'All' | ProjectCategory> = ['All', 'Backend & Systems', 'Full-Stack', 'Web Apps']

interface ProjectsSectionProps {
  selectedProjectId: string | null
  onSelectProject: (projectId: string | null) => void
}

export function ProjectsSection({ selectedProjectId, onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All')

  const pipelineProjects = PORTFOLIO_PROJECTS.filter(project => project.pipeline && project.pipeline.length > 0)
  const [spotlightId, setSpotlightId] = useState<string>(pipelineProjects[0]?.id ?? 'syncra')
  const [activeStage, setActiveStage] = useState(0)

  const filteredProjects =
    activeFilter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter(project => project.category === activeFilter)

  const selectedProject: PortfolioProject | null =
    PORTFOLIO_PROJECTS.find(project => project.id === selectedProjectId) ?? null

  const activeSpotlight =
    pipelineProjects.find(project => project.id === spotlightId) ?? pipelineProjects[0] ?? null
  const spotlightPipeline = activeSpotlight?.pipeline ?? []

  useEffect(() => {
    setActiveStage(0)
  }, [spotlightId])

  useEffect(() => {
    if (!selectedProject) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onSelectProject(null)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedProject, onSelectProject])

  return (
    <section
      id='projects'
      aria-labelledby='projects-heading'
      className='border-t border-[#171412]/12 bg-[#efe9df]/55 py-20 sm:py-28 lg:py-32'
    >
      <div className='portfolio-container'>
        <div className='mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171412]/12 pb-5'>
          <p className='font-ea-mono text-[11px] font-medium tracking-[0.22em] text-[#77716e] uppercase'>
            <span className='text-[#ff4829]'>02</span> / Selected Work
          </p>
          <p className='font-ea-mono text-[11px] tracking-[0.18em] text-[#77716e] uppercase'>
            0{PORTFOLIO_PROJECTS.length} Projects Indexed
          </p>
        </div>

        <div className='flex flex-col justify-between gap-8 lg:flex-row lg:items-end'>
          <div className='max-w-2xl'>
            <h2
              id='projects-heading'
              className='font-ea-display text-3xl leading-[1.02] font-black tracking-[-0.03em] text-[#171412] uppercase sm:text-5xl lg:text-[56px]'
            >
              Systems &amp; <span className='text-[#ff4829]'>Projects</span>
            </h2>
            <p className='mt-4 text-[16px] leading-[1.6] font-light text-[#77716e]'>
              Full-stack web apps, offline encrypted P2P networking, and backend code-verification systems—inspect any
              project below to review its architecture and stack.
            </p>
          </div>

          <div role='tablist' aria-label='Filter projects by discipline' className='flex flex-wrap gap-6'>
            {FILTERS.map(filter => {
              const isActive = activeFilter === filter

              return (
                <button
                  key={filter}
                  role='tab'
                  type='button'
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`cursor-pointer border-b-2 pb-2 font-ea-mono text-[11.5px] font-medium tracking-[0.16em] uppercase transition-colors ${
                    isActive
                      ? 'border-[#ff4829] text-[#171412]'
                      : 'border-transparent text-[#77716e] hover:text-[#171412]'
                  }`}
                >
                  {filter}
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive Architecture Deep-Dive (Syncra P2P & HackCheck Engine) */}
        {activeSpotlight && (activeFilter === 'All' || activeFilter === 'Backend & Systems') && (
          <div className='mt-12 rounded-[10px] border border-[#171412]/12 bg-[#fbf9f5] p-6 sm:p-8 lg:p-10'>
            <div className='flex flex-col justify-between gap-6 border-b border-[#171412]/10 pb-6 lg:flex-row lg:items-end'>
              <div>
                <div className='flex flex-wrap items-center gap-5'>
                  {pipelineProjects.map(project => {
                    const isCurrent = project.id === activeSpotlight.id

                    return (
                      <button
                        key={project.id}
                        type='button'
                        onClick={() => setSpotlightId(project.id)}
                        className={`cursor-pointer border-b pb-1 font-ea-mono text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                          isCurrent
                            ? 'border-[#ff4829] text-[#ff4829]'
                            : 'border-transparent text-[#77716e] hover:text-[#171412]'
                        }`}
                      >
                        {project.title}
                      </button>
                    )
                  })}
                </div>
                <h3 className='font-ea-display mt-3 text-2xl font-black tracking-[-0.02em] text-[#171412] uppercase sm:text-3xl'>
                  {activeSpotlight.title} — {activeSpotlight.pipelineSubtitle}
                </h3>
              </div>

              <button
                type='button'
                onClick={() => onSelectProject(activeSpotlight.id)}
                className='inline-flex cursor-pointer items-center gap-2 self-start font-ea-mono text-[11.5px] font-medium tracking-[0.14em] text-[#171412] uppercase transition-colors hover:text-[#ff4829] lg:self-auto'
              >
                Read full architecture
                <ArrowUpRightIcon className='h-4 w-4 text-[#ff4829]' strokeWidth={2} />
              </button>
            </div>

            <div className='mt-6 grid grid-cols-1 gap-3 sm:grid-cols-5'>
              {spotlightPipeline.map((stage, idx) => {
                const isSelected = activeStage === idx

                return (
                  <button
                    key={stage.step}
                    type='button'
                    onClick={() => setActiveStage(idx)}
                    className={`cursor-pointer rounded-[6px] border p-4 text-left transition-colors ${
                      isSelected
                        ? 'border-[#171412] bg-[#171412] text-[#f6f4f0]'
                        : 'border-[#171412]/12 bg-[#f6f4f0] text-[#171412] hover:border-[#171412]/35'
                    }`}
                  >
                    <span
                      className={`font-ea-mono text-[11px] tracking-[0.16em] ${
                        isSelected ? 'text-[#ff4829]' : 'text-[#77716e]'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <p className='mt-2 text-[14px] leading-snug font-medium'>{stage.title}</p>
                  </button>
                )
              })}
            </div>

            {spotlightPipeline[activeStage] && (
              <div className='mt-5 grid grid-cols-1 gap-4 rounded-[6px] bg-[#efe9df]/70 p-5 lg:grid-cols-12 lg:items-center'>
                <p className='text-[14.5px] leading-[1.6] text-[#171412]/85 lg:col-span-7'>
                  <span className='mr-2 font-ea-mono text-[11px] font-medium tracking-[0.14em] text-[#ff4829] uppercase'>
                    Stage {spotlightPipeline[activeStage].step}
                  </span>
                  {spotlightPipeline[activeStage].detail}
                </p>
                <pre className='overflow-x-auto rounded-[4px] bg-[#171412] px-4 py-3 font-ea-mono text-[12px] leading-relaxed text-[#f6f4f0]/90 lg:col-span-5'>
                  <code>{spotlightPipeline[activeStage].snippet}</code>
                </pre>
              </div>
            )}
          </div>
        )}

        {/* Editorial Index List */}
        <div className='mt-12 border-t border-[#171412]/15'>
          {filteredProjects.map(project => (
            <article
              key={project.id}
              className='group grid grid-cols-1 gap-6 border-b border-[#171412]/15 py-8 transition-colors hover:bg-[#fbf9f5]/70 sm:px-4 lg:grid-cols-12 lg:items-center'
            >
              <div className='flex items-center gap-4 lg:col-span-3'>
                <span
                  aria-hidden
                  className='h-12 w-3 shrink-0 rounded-[2px]'
                  style={{ backgroundColor: project.colors.spine }}
                />
                <div>
                  <div className='flex items-center gap-3 font-ea-mono text-[11px] tracking-[0.16em] text-[#77716e] uppercase'>
                    <span className='text-[#ff4829]'>{project.number}</span>
                    <span>{project.label}</span>
                  </div>
                  <h3 className='font-ea-display mt-1 text-2xl font-black tracking-[-0.02em] text-[#171412] uppercase transition-colors group-hover:text-[#ff4829]'>
                    {project.title}
                  </h3>
                </div>
              </div>

              <div className='space-y-3 lg:col-span-5'>
                <p className='text-[15px] leading-[1.6] font-light text-[#171412]/80'>{project.summary}</p>
                <p className='font-ea-mono text-[11.5px] leading-[1.7] tracking-[0.04em] text-[#77716e]'>
                  {project.skills.slice(0, 6).map((skill, index) => (
                    <Fragment key={skill}>
                      {index > 0 && <span className='text-[#ff4829]'> / </span>}
                      <span>{skill}</span>
                    </Fragment>
                  ))}
                </p>
              </div>

              <div className='flex flex-wrap items-center gap-5 lg:col-span-4 lg:justify-end'>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target='_blank'
                    rel='noreferrer'
                    className='inline-flex items-center gap-1.5 font-ea-mono text-[11.5px] font-medium tracking-[0.14em] text-[#77716e] uppercase transition-colors hover:text-[#ff4829]'
                  >
                    Live
                    <ArrowUpRightIcon className='h-3.5 w-3.5' strokeWidth={2} />
                  </a>
                )}

                <a
                  href={project.repoUrl}
                  target='_blank'
                  rel='noreferrer'
                  className='inline-flex items-center gap-1.5 font-ea-mono text-[11.5px] font-medium tracking-[0.14em] text-[#77716e] uppercase transition-colors hover:text-[#171412]'
                >
                  GitHub
                  <ArrowUpRightIcon className='h-3.5 w-3.5' strokeWidth={2} />
                </a>

                <button
                  type='button'
                  onClick={() => onSelectProject(project.id)}
                  aria-label={`Inspect ${project.title} details`}
                  className='inline-flex cursor-pointer items-center gap-2 border-b border-[#171412] pb-0.5 font-ea-mono text-[11.5px] font-medium tracking-[0.14em] text-[#171412] uppercase transition-colors hover:border-[#ff4829] hover:text-[#ff4829]'
                >
                  Inspect
                  <ArrowUpRightIcon className='h-3.5 w-3.5' strokeWidth={2} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Editorial Monograph Modal */}
      {selectedProject && (
        <div
          role='dialog'
          aria-modal='true'
          aria-labelledby='project-modal-title'
          className='fixed inset-0 z-50 flex items-center justify-center bg-[#171412]/70 p-4 backdrop-blur-[2px] sm:p-6'
          onClick={() => onSelectProject(null)}
        >
          <div
            className='relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[10px] bg-[#fbf9f5] p-6 shadow-2xl sm:p-10'
            onClick={event => event.stopPropagation()}
          >
            <div className='flex items-start justify-between gap-4 border-b border-[#171412]/12 pb-6'>
              <div>
                <p className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#ff4829] uppercase'>
                  Volume {selectedProject.number} · {selectedProject.category} · {selectedProject.year}
                </p>
                <h3
                  id='project-modal-title'
                  className='font-ea-display mt-2 text-3xl font-black tracking-[-0.03em] text-[#171412] uppercase sm:text-4xl'
                >
                  {selectedProject.title}
                </h3>
                <p className='mt-2 font-ea-mono text-[12px] text-[#77716e]'>{selectedProject.role}</p>
              </div>

              <button
                type='button'
                onClick={() => onSelectProject(null)}
                aria-label='Close project details'
                className='grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-[#171412]/25 text-[#171412] transition-colors hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0]'
              >
                <XIcon className='h-4 w-4' strokeWidth={2} />
              </button>
            </div>

            <div className='mt-6 space-y-6'>
              <div
                className='rounded-[6px] p-5'
                style={{ backgroundColor: selectedProject.colors.cover }}
              >
                <p className='font-ea-mono text-[11px] font-medium tracking-[0.18em] text-[#171412]/70 uppercase'>
                  {selectedProject.chapter}
                </p>
                <p className='mt-2 text-[16px] leading-[1.65] font-normal text-[#171412]'>
                  {selectedProject.text}
                </p>
              </div>

              <div>
                <h4 className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#77716e] uppercase'>
                  Skills &amp; Technologies Used
                </h4>
                <p className='mt-3 border-t border-[#171412]/10 pt-4 font-ea-mono text-[12.5px] leading-[1.9] text-[#171412]'>
                  {selectedProject.skills.map((skill, idx) => (
                    <Fragment key={skill}>
                      {idx > 0 && <span className='text-[#ff4829]'> / </span>}
                      <span>{skill}</span>
                    </Fragment>
                  ))}
                </p>
              </div>

              <div>
                <h4 className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#77716e] uppercase'>
                  Architecture &amp; Implementation Notes
                </h4>
                <ul className='mt-3 space-y-3 border-t border-[#171412]/10 pt-4'>
                  {selectedProject.architectureNotes.map((note, idx) => (
                    <li key={note} className='flex gap-3 text-[15px] leading-[1.6] font-light text-[#171412]/85'>
                      <span className='font-ea-mono text-[12px] font-medium text-[#ff4829]'>
                        0{idx + 1}
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#77716e] uppercase'>
                  Key Technical Highlights
                </h4>
                <div className='mt-3 grid grid-cols-1 gap-2.5 border-t border-[#171412]/10 pt-4 sm:grid-cols-2'>
                  {selectedProject.highlights.map(item => (
                    <p key={item} className='font-ea-mono text-[12.5px] leading-[1.5] text-[#171412]/85'>
                      <span className='mr-2 text-[#ff4829]'>·</span>
                      {item}
                    </p>
                  ))}
                </div>
              </div>

              <div className='flex flex-wrap items-center justify-between gap-4 border-t border-[#171412]/12 pt-6'>
                <span className='font-ea-mono text-[11px] tracking-[0.16em] text-[#77716e] uppercase'>
                  Press ESC to close
                </span>
                <div className='flex flex-wrap items-center gap-4'>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target='_blank'
                      rel='noreferrer'
                      className='inline-flex items-center gap-1.5 font-ea-mono text-[12px] font-medium tracking-[0.14em] text-[#171412] uppercase transition-colors hover:text-[#ff4829]'
                    >
                      Live App
                      <ArrowUpRightIcon className='h-4 w-4 text-[#ff4829]' strokeWidth={2} />
                    </a>
                  )}
                  <a
                    href={selectedProject.repoUrl}
                    target='_blank'
                    rel='noreferrer'
                    className='ea-cta ea-cta-diagonal'
                  >
                    <span className='ea-cta-label'>View Repository</span>
                    <span aria-hidden className='ea-cta-mark'>
                      <ArrowUpRightIcon className='ea-cta-arrow ea-cta-arrow-out' strokeWidth={2} />
                      <ArrowUpRightIcon className='ea-cta-arrow ea-cta-arrow-in' strokeWidth={2} />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

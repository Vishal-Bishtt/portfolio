import { Fragment } from 'react'
import { SKILL_GROUPS } from '../data/portfolio'

export function SkillsSection() {
  return (
    <section
      id='skills'
      aria-labelledby='skills-heading'
      className='border-t border-[#171412]/12 bg-[#f6f4f0] py-20 sm:py-28 lg:py-32'
    >
      <div className='portfolio-container'>
        <div className='mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171412]/12 pb-5'>
          <p className='font-ea-mono text-[11px] font-medium tracking-[0.22em] text-[#77716e] uppercase'>
            <span className='text-[#ff4829]'>03</span> / Technical Index
          </p>
          <p className='font-ea-mono text-[11px] tracking-[0.18em] text-[#77716e] uppercase'>
            Stack &amp; Foundations
          </p>
        </div>

        <div className='grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16'>
          <div className='lg:col-span-4'>
            <h2
              id='skills-heading'
              className='font-ea-display text-3xl leading-[1.04] font-black tracking-[-0.03em] text-[#171412] uppercase sm:text-5xl'
            >
              Tools &amp; <span className='text-[#ff4829]'>Craft</span>
            </h2>
            <p className='mt-5 text-[15.5px] leading-[1.65] font-light text-[#77716e]'>
              Focused on durable backend engineering and full-stack fundamentals—choosing boring, reliable technology
              where it counts and clean abstractions everywhere else.
            </p>
          </div>

          <div className='border-t border-[#171412]/15 lg:col-span-8'>
            {SKILL_GROUPS.map(group => (
              <div
                key={group.number}
                className='grid grid-cols-1 gap-4 border-b border-[#171412]/15 py-7 sm:grid-cols-12 sm:gap-6'
              >
                <div className='sm:col-span-5'>
                  <div className='flex items-baseline gap-3'>
                    <span className='font-ea-mono text-[12px] font-medium text-[#ff4829]'>{group.number}</span>
                    <h3 className='font-ea-display text-xl font-black tracking-[-0.02em] text-[#171412] uppercase'>
                      {group.area}
                    </h3>
                  </div>
                  <p className='mt-2 pl-7 text-[14px] leading-[1.55] font-light text-[#77716e]'>{group.focus}</p>
                </div>

                <div className='flex items-center pl-7 sm:col-span-7 sm:pl-0'>
                  <p className='font-ea-mono text-[13px] leading-[1.9] text-[#171412]'>
                    {group.items.map((item, idx) => (
                      <Fragment key={item}>
                        {idx > 0 && <span className='text-[#ff4829]'> / </span>}
                        <span>{item}</span>
                      </Fragment>
                    ))}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

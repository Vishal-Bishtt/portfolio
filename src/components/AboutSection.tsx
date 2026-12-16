import { ENGINEERING_PRINCIPLES } from '../data/portfolio'

export function AboutSection() {
  return (
    <section
      id='about'
      aria-labelledby='about-heading'
      className='border-t border-[#171412]/12 bg-[#f6f4f0] py-20 sm:py-28 lg:py-32'
    >
      <div className='portfolio-container'>
        <div className='mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171412]/12 pb-5'>
          <p className='font-ea-mono text-[11px] font-medium tracking-[0.22em] text-[#77716e] uppercase'>
            <span className='text-[#ff4829]'>01</span> / About
          </p>
          <p className='font-ea-mono text-[11px] tracking-[0.18em] text-[#77716e] uppercase'>
            Computer Science · Backend &amp; Full-Stack
          </p>
        </div>

        <div className='grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16'>
          <div className='lg:col-span-7'>
            <h2
              id='about-heading'
              className='font-ea-display text-3xl leading-[1.04] font-black tracking-[-0.03em] text-[#171412] uppercase sm:text-5xl lg:text-[56px]'
            >
              Turning ideas into <span className='text-[#ff4829]'>reliable</span> software products.
            </h2>

            <div className='mt-8 max-w-2xl space-y-5 text-[16px] leading-[1.7] font-light text-[#171412]/85 sm:text-[17px]'>
              <p>
                I&apos;m Vishal Bisht, a Computer Science student with a strong focus on backend systems, applied
                networking, and full-stack product engineering. I build across Java 21, Spring Boot, PostgreSQL,
                Supabase, Express, and React with TypeScript.
              </p>
              <p>
                My recent work spans <strong className='font-medium text-[#171412]'>Quarter</strong> (a full-stack
                weekend concierge with Supabase RLS and server-side rate limiting),{' '}
                <strong className='font-medium text-[#171412]'>Syncra</strong> (an offline X25519 + AES-256-GCM P2P LAN
                chat and file-transfer system in Java 21), and{' '}
                <strong className='font-medium text-[#171412]'>HackCheck</strong> (Java tokenization &amp; Winnowing
                fingerprinting for hackathon originality verification).
              </p>
            </div>

            <div className='mt-12 border-t border-[#171412]/12'>
              {ENGINEERING_PRINCIPLES.map(principle => (
                <div
                  key={principle.number}
                  className='grid grid-cols-1 gap-2 border-b border-[#171412]/12 py-6 sm:grid-cols-12 sm:gap-6'
                >
                  <span className='font-ea-mono text-[12px] font-medium tracking-[0.16em] text-[#ff4829] sm:col-span-2'>
                    {principle.number}
                  </span>
                  <h3 className='text-[16px] font-medium text-[#171412] sm:col-span-4'>{principle.title}</h3>
                  <p className='text-[14.5px] leading-[1.6] font-light text-[#77716e] sm:col-span-6'>
                    {principle.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className='lg:col-span-5'>
            <figure className='sticky top-10'>
              <div className='overflow-hidden rounded-[10px] bg-[#efe9df] p-3 sm:p-4'>
                <img
                  src='/assets/aistudio/Gemini_Generated_Image_3344668dee38e904_2ed2c8db.png'
                  alt='Portrait of Vishal Bisht'
                  loading='lazy'
                  decoding='async'
                  referrerPolicy='no-referrer'
                  className='aspect-[3/4] w-full rounded-[6px] object-cover object-top'
                />
              </div>
              <figcaption className='mt-4 flex items-center justify-between gap-4 font-ea-mono text-[11px] tracking-[0.14em] text-[#77716e] uppercase'>
                <span>Vishal Bisht · Portrait Monograph</span>
                <span className='text-[#171412]'>Java / Spring / React</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}

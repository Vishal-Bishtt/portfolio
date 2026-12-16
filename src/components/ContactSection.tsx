import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowUpIcon, ArrowUpRightIcon, CheckIcon, CopyIcon } from 'lucide-react'
import { InkButton } from '@/components/ui/elias-author-hero'
import { HERO_SOCIALS, PORTFOLIO_EMAIL } from '../data/portfolio'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DAILY_LIMIT = 4
const RATE_LIMIT_STORAGE_KEY = 'portfolio_contact_daily_limit_v1'
const LIMIT_REACHED_MESSAGE = 'Maximum limit to send the mail has reached for today. Try again tomorrow.'

function getLocalDayKey(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function readLocalSendCount(today: string): number {
  try {
    const raw = window.localStorage.getItem(RATE_LIMIT_STORAGE_KEY)
    if (!raw) return 0
    const parsed = JSON.parse(raw) as { day?: unknown; count?: unknown }
    if (parsed.day !== today || typeof parsed.count !== 'number' || !Number.isFinite(parsed.count)) {
      return 0
    }
    return Math.max(0, parsed.count)
  } catch {
    return 0
  }
}

function writeLocalSendCount(today: string, count: number): void {
  try {
    window.localStorage.setItem(RATE_LIMIT_STORAGE_KEY, JSON.stringify({ day: today, count }))
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedMessage = message.trim()

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please fill in your name, email, and a short note before sending.')
      return
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }

    const today = getLocalDayKey()
    const sentToday = readLocalSendCount(today)
    if (sentToday >= DAILY_LIMIT) {
      setError(LIMIT_REACHED_MESSAGE)
      return
    }

    setSending(true)
    setError('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      })

      const data = (await response.json().catch(() => null)) as { error?: string } | null
      if (!response.ok) {
        if (response.status === 429) {
          writeLocalSendCount(today, DAILY_LIMIT)
        }
        setError(data?.error || 'Could not send your note right now. Please try again or email directly.')
        return
      }

      writeLocalSendCount(today, sentToday + 1)
      setSubmitted(true)
    } catch {
      setError('Could not send your note right now. Please try again or email directly.')
    } finally {
      setSending(false)
    }
  }

  const handleReset = () => {
    setName('')
    setEmail('')
    setMessage('')
    setSubmitted(false)
    setError('')
  }

  return (
    <>
      <section
        id='contact'
        aria-labelledby='contact-heading'
        className='border-t border-[#171412]/12 bg-[#efe9df]/65 py-20 sm:py-28 lg:py-32'
      >
        <div className='portfolio-container'>
          <div className='mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171412]/12 pb-5'>
            <p className='font-ea-mono text-[11px] font-medium tracking-[0.22em] text-[#77716e] uppercase'>
              <span className='text-[#ff4829]'>04</span> / Correspondence
            </p>
            <p className='font-ea-mono text-[11px] tracking-[0.18em] text-[#77716e] uppercase'>
              Open to Internships &amp; Collaborations
            </p>
          </div>

          <div className='grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16'>
            <div className='flex flex-col justify-between lg:col-span-5'>
              <div>
                <h2
                  id='contact-heading'
                  className='font-ea-display text-3xl leading-[1.02] font-black tracking-[-0.03em] text-[#171412] uppercase sm:text-5xl lg:text-[54px]'
                >
                  Let&apos;s build something <span className='text-[#ff4829]'>solid</span>.
                </h2>
                <p className='mt-5 max-w-md text-[16px] leading-[1.65] font-light text-[#77716e]'>
                  Interested in backend engineering roles, full-stack collaboration, or discussing HackCheck and Java
                  systems architecture? Send a note directly.
                </p>

                <div className='mt-8 border-t border-[#171412]/15 pt-6'>
                  <p className='font-ea-mono text-[11px] tracking-[0.2em] text-[#77716e] uppercase'>Direct Email</p>
                  <div className='mt-2 flex flex-wrap items-center gap-4'>
                    <a
                      href={`mailto:${PORTFOLIO_EMAIL}`}
                      className='font-ea-mono text-[16px] font-medium text-[#171412] underline decoration-[#ff4829]/60 underline-offset-4 transition-colors hover:text-[#ff4829]'
                    >
                      {PORTFOLIO_EMAIL}
                    </a>
                    <button
                      type='button'
                      onClick={handleCopyEmail}
                      className='inline-flex cursor-pointer items-center gap-1.5 font-ea-mono text-[11px] font-medium tracking-[0.16em] text-[#77716e] uppercase transition-colors hover:text-[#171412]'
                    >
                      {copied ? (
                        <>
                          <CheckIcon className='h-3.5 w-3.5 text-[#ff4829]' strokeWidth={2.2} />
                          Copied
                        </>
                      ) : (
                        <>
                          <CopyIcon className='h-3.5 w-3.5' strokeWidth={2} />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className='mt-10 border-t border-[#171412]/15 pt-6'>
                <p className='font-ea-mono text-[11px] tracking-[0.2em] text-[#77716e] uppercase'>Elsewhere</p>
                <ul className='mt-3 flex flex-wrap items-center gap-6'>
                  {HERO_SOCIALS.map(link => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                        className='inline-flex items-center gap-1 text-[14.5px] font-medium text-[#171412] transition-colors hover:text-[#ff4829]'
                      >
                        {link.label}
                        <ArrowUpRightIcon className='h-3.5 w-3.5 text-[#ff4829]' strokeWidth={2} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Stationery Dispatch Sheet matching Elias's letter aesthetic */}
            <div className='lg:col-span-7'>
              <div className='relative rounded-[6px] bg-[#fbf9f5] p-6 shadow-[0_20px_48px_-24px_rgba(23,20,18,0.35)] sm:p-9'>
                <div className='flex items-start justify-between gap-4 border-b border-[#171412]/10 pb-5'>
                  <div>
                    <p className='font-ea-mono text-[11px] font-medium tracking-[0.22em] text-[#77716e] uppercase'>
                      Dispatch Sheet · To Vishal Bisht
                    </p>
                    <p className='font-ea-mono mt-2 text-[16px] text-[#171412]'>Hello Vishal,</p>
                  </div>
                  <span
                    aria-hidden
                    className='grid h-14 w-14 shrink-0 rotate-12 place-items-center rounded-full border-2 border-[#ff4829] font-ea-display text-[13px] font-black tracking-[0.06em] text-[#ff4829] uppercase'
                  >
                    VB
                  </span>
                </div>

                {submitted ? (
                  <div className='py-10'>
                    <p className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#ff4829] uppercase'>
                      Note Sent
                    </p>
                    <h3 className='font-ea-display mt-2 text-2xl font-black tracking-[-0.02em] text-[#171412] uppercase'>
                      Thanks for writing, {name.trim()}.
                    </h3>
                    <p className='mt-3 max-w-lg text-[15px] leading-[1.6] font-light text-[#77716e]'>
                      Your message has been delivered to Vishal&apos;s inbox. Expect a reply within 24–48 hours.
                    </p>
                    <div className='mt-7 flex flex-wrap items-center gap-4'>
                      <InkButton
                        label='Open in Mail'
                        icon='up-right'
                        href={`mailto:${PORTFOLIO_EMAIL}?subject=${encodeURIComponent(`Portfolio Note from ${name.trim()}`)}&body=${encodeURIComponent(`${message.trim()}\n\n— ${name.trim()} (${email.trim()})`)}`}
                      />
                      <button
                        type='button'
                        onClick={handleReset}
                        className='cursor-pointer font-ea-mono text-[11.5px] font-medium tracking-[0.16em] text-[#77716e] uppercase transition-colors hover:text-[#171412]'
                      >
                        Write another note
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className='mt-6 space-y-5'>
                    <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
                      <div>
                        <label
                          htmlFor='contact-name'
                          className='block font-ea-mono text-[11px] font-medium tracking-[0.18em] text-[#77716e] uppercase'
                        >
                          Your Name
                        </label>
                        <input
                          id='contact-name'
                          type='text'
                          value={name}
                          disabled={sending}
                          onChange={event => setName(event.target.value)}
                          placeholder='Alex Rivera'
                          className='mt-2 w-full border-b border-[#171412]/25 bg-transparent pb-2.5 font-ea-mono text-[15px] text-[#171412] placeholder:text-[#77716e]/60 focus:border-[#ff4829] focus:outline-none disabled:opacity-60'
                        />
                      </div>

                      <div>
                        <label
                          htmlFor='contact-email'
                          className='block font-ea-mono text-[11px] font-medium tracking-[0.18em] text-[#77716e] uppercase'
                        >
                          Email Address
                        </label>
                        <input
                          id='contact-email'
                          type='email'
                          value={email}
                          disabled={sending}
                          onChange={event => setEmail(event.target.value)}
                          placeholder='alex@company.com'
                          className='mt-2 w-full border-b border-[#171412]/25 bg-transparent pb-2.5 font-ea-mono text-[15px] text-[#171412] placeholder:text-[#77716e]/60 focus:border-[#ff4829] focus:outline-none disabled:opacity-60'
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor='contact-message'
                        className='block font-ea-mono text-[11px] font-medium tracking-[0.18em] text-[#77716e] uppercase'
                      >
                        Message
                      </label>
                      <textarea
                        id='contact-message'
                        rows={4}
                        value={message}
                        disabled={sending}
                        onChange={event => setMessage(event.target.value)}
                        placeholder='Tell me about the project, role, or engineering problem you have in mind...'
                        className='mt-2 w-full resize-none border-b border-[#171412]/25 bg-transparent pb-2.5 font-ea-mono text-[15px] leading-[1.65] text-[#171412] placeholder:text-[#77716e]/60 focus:border-[#ff4829] focus:outline-none disabled:opacity-60'
                      />
                    </div>

                    {error && (
                      <p role='alert' className='font-ea-mono text-[12px] text-[#ff4829]'>
                        {error}
                      </p>
                    )}

                    <div className='flex flex-wrap items-center justify-between gap-4 pt-2'>
                      <p className='font-ea-mono text-[11px] tracking-[0.16em] text-[#77716e] uppercase'>
                        Reply within 24–48 hrs
                      </p>
                      <InkButton type='submit' disabled={sending} label={sending ? 'Sending...' : 'Send Note'} icon='right' />
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className='border-t border-[#171412]/12 bg-[#f6f4f0] py-8'>
        <div className='portfolio-container flex flex-wrap items-center justify-between gap-4'>
          <div className='flex items-center gap-4'>
            <a
              href='#top'
              className='font-ea-display text-xl leading-none font-black tracking-[-0.045em] text-[#ff4829] uppercase'
            >
              VB
            </a>
            <span className='font-ea-mono text-[11px] tracking-[0.14em] text-[#77716e] uppercase'>
              © {new Date().getFullYear()} Vishal Bisht
            </span>
          </div>

          <a
            href='#top'
            className='inline-flex items-center gap-2 font-ea-mono text-[11px] font-medium tracking-[0.18em] text-[#171412] uppercase transition-colors hover:text-[#ff4829]'
          >
            Back to top
            <ArrowUpIcon className='h-3.5 w-3.5 text-[#ff4829]' strokeWidth={2} />
          </a>
        </div>
      </footer>
    </>
  )
}

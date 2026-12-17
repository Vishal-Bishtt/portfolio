import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { ArrowUpIcon, ArrowUpRightIcon, CheckIcon, CopyIcon } from 'lucide-react'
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

type TerminalStep = 'name' | 'email' | 'message' | 'sending' | 'done'

export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [nameCaret, setNameCaret] = useState(0)
  const [emailCaret, setEmailCaret] = useState(0)
  const [messageCaret, setMessageCaret] = useState(0)
  const [step, setStep] = useState<TerminalStep>('name')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const nameInputRef = useRef<HTMLInputElement>(null)
  const emailInputRef = useRef<HTMLInputElement>(null)
  const messageInputRef = useRef<HTMLTextAreaElement>(null)

  const focusStep = (target: 'name' | 'email' | 'message') => {
    window.requestAnimationFrame(() => {
      if (target === 'name') nameInputRef.current?.focus()
      if (target === 'email') emailInputRef.current?.focus()
      if (target === 'message') messageInputRef.current?.focus()
    })
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  const handleAdvanceFromName = () => {
    if (!name.trim()) {
      setError('please enter your name before continuing.')
      return
    }
    setError('')
    setStep('email')
    focusStep('email')
  }

  const handleAdvanceFromEmail = () => {
    const trimmedEmail = email.trim()
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setError('please enter a valid email address.')
      return
    }
    setError('')
    setStep('message')
    focusStep('message')
  }

  const submitMessage = async () => {
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedMessage = message.trim()

    if (!trimmedName) {
      setError('please enter your name before sending.')
      setStep('name')
      focusStep('name')
      return
    }

    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setError('please enter a valid email address.')
      setStep('email')
      focusStep('email')
      return
    }

    if (!trimmedMessage) {
      setError('please enter a message before sending.')
      focusStep('message')
      return
    }

    const today = getLocalDayKey()
    const sentToday = readLocalSendCount(today)
    if (sentToday >= DAILY_LIMIT) {
      setError(LIMIT_REACHED_MESSAGE)
      return
    }

    setStep('sending')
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
        setError(data?.error || 'could not send your mail right now. please try again.')
        setStep('message')
        focusStep('message')
        return
      }

      writeLocalSendCount(today, sentToday + 1)
      setStep('done')
    } catch {
      setError('could not send your mail right now. please try again.')
      setStep('message')
      focusStep('message')
    }
  }

  const handleNameKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      handleAdvanceFromName()
    }
  }

  const handleEmailKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      handleAdvanceFromEmail()
    } else if (event.key === 'Backspace' && email.length === 0) {
      event.preventDefault()
      setError('')
      setStep('name')
      focusStep('name')
    }
  }

  const handleMessageKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && (event.shiftKey || event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      void submitMessage()
    }
  }

  const handleReset = () => {
    setName('')
    setEmail('')
    setMessage('')
    setNameCaret(0)
    setEmailCaret(0)
    setMessageCaret(0)
    setStep('name')
    setError('')
    focusStep('name')
  }

  const handleTerminalBodyClick = (target: EventTarget) => {
    if (target instanceof HTMLElement && target.closest('button, a, input, textarea')) {
      return
    }
    if (step === 'name' || step === 'email' || step === 'message') {
      focusStep(step)
    }
  }

  return (
    <>
      <section
        id='contact'
        aria-labelledby='contact-heading'
        className='border-t border-[#171412]/12 bg-[#efe9df]/65 py-20 sm:py-28 lg:py-32'
      >
        <div className='portfolio-container'>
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

            {/* Interactive Apple macOS Terminal mail composer */}
            <div className='lg:col-span-7'>
              <div className='overflow-hidden rounded-[12px] border border-[#171412]/15 bg-[#fbf9f5] shadow-[0_24px_56px_-26px_rgba(23,20,18,0.32)]'>
                <div className='flex items-center justify-between border-b border-[#171412]/12 bg-[#efe9df]/80 px-4 py-3'>
                  <div className='flex items-center gap-2' aria-hidden>
                    <span className='h-3 w-3 rounded-full bg-[#ff5f56] ring-1 ring-black/10' />
                    <span className='h-3 w-3 rounded-full bg-[#ffbd2e] ring-1 ring-black/10' />
                    <span className='h-3 w-3 rounded-full bg-[#27c93f] ring-1 ring-black/10' />
                  </div>
                  <p className='font-ea-mono text-[11.5px] tracking-[0.04em] text-[#77716e]'>
                    vishal@portfolio — mail — zsh
                  </p>
                  <span aria-hidden className='w-[52px]' />
                </div>

                <div
                  onClick={event => handleTerminalBodyClick(event.target)}
                  className='flex min-h-[340px] cursor-text flex-col justify-between p-6 font-ea-mono text-[14px] leading-[1.7] text-[#171412] sm:p-8'
                >
                  <div className='space-y-2.5'>
                    <p className='break-all'>
                      <span className='text-[#ff4829]'>$</span> send-mail:{' '}
                      <span className='text-[#77716e]'>{PORTFOLIO_EMAIL}</span>
                    </p>

                    {/* Step 1: $ name */}
                    {step === 'name' ? (
                      <div className='flex items-baseline gap-2'>
                        <label htmlFor='terminal-name' className='shrink-0'>
                          <span className='text-[#ff4829]'>$</span> name:
                        </label>
                        <div className='relative min-w-0 flex-1'>
                          <span aria-hidden className='pointer-events-none block whitespace-pre-wrap break-all'>
                            {name ? (
                              <>
                                {name.slice(0, nameCaret)}
                                <span className='terminal-cursor' />
                                {name.slice(nameCaret)}
                              </>
                            ) : (
                              <>
                                <span className='terminal-cursor' />
                                <span className='ml-0.5 text-[#77716e]/50'>your name</span>
                              </>
                            )}
                          </span>
                          <input
                            ref={nameInputRef}
                            id='terminal-name'
                            type='text'
                            size={1}
                            spellCheck={false}
                            value={name}
                            onChange={event => {
                              setName(event.target.value)
                              setNameCaret(event.currentTarget.selectionStart ?? event.target.value.length)
                              if (error) setError('')
                            }}
                            onSelect={event => setNameCaret(event.currentTarget.selectionStart ?? name.length)}
                            onKeyUp={event => setNameCaret(event.currentTarget.selectionStart ?? name.length)}
                            onClick={event => setNameCaret(event.currentTarget.selectionStart ?? name.length)}
                            onKeyDown={handleNameKeyDown}
                            autoComplete='name'
                            className='absolute inset-0 h-full w-full bg-transparent text-transparent caret-transparent focus:outline-none'
                          />
                        </div>
                      </div>
                    ) : (
                      <p>
                        <button
                          type='button'
                          disabled={step === 'sending' || step === 'done'}
                          onClick={() => {
                            setError('')
                            setNameCaret(name.length)
                            setStep('name')
                            focusStep('name')
                          }}
                          className='cursor-pointer text-left transition-opacity hover:opacity-75 disabled:cursor-default disabled:hover:opacity-100'
                        >
                          <span className='text-[#ff4829]'>$</span> name:{' '}
                          <span className='text-[#171412]'>{name.trim()}</span>
                        </button>
                      </p>
                    )}

                    {/* Step 2: $ email */}
                    {step === 'email' && (
                      <div className='flex items-baseline gap-2'>
                        <label htmlFor='terminal-email' className='shrink-0'>
                          <span className='text-[#ff4829]'>$</span> email:
                        </label>
                        <div className='relative min-w-0 flex-1'>
                          <span aria-hidden className='pointer-events-none block whitespace-pre-wrap break-all'>
                            {email ? (
                              <>
                                {email.slice(0, emailCaret)}
                                <span className='terminal-cursor' />
                                {email.slice(emailCaret)}
                              </>
                            ) : (
                              <>
                                <span className='terminal-cursor' />
                                <span className='ml-0.5 text-[#77716e]/50'>you@domain.com</span>
                              </>
                            )}
                          </span>
                          <input
                            ref={emailInputRef}
                            id='terminal-email'
                            type='email'
                            size={1}
                            spellCheck={false}
                            value={email}
                            onChange={event => {
                              setEmail(event.target.value)
                              setEmailCaret(event.currentTarget.selectionStart ?? event.target.value.length)
                              if (error) setError('')
                            }}
                            onSelect={event => setEmailCaret(event.currentTarget.selectionStart ?? email.length)}
                            onKeyUp={event => setEmailCaret(event.currentTarget.selectionStart ?? email.length)}
                            onClick={event => setEmailCaret(event.currentTarget.selectionStart ?? email.length)}
                            onKeyDown={handleEmailKeyDown}
                            autoComplete='email'
                            className='absolute inset-0 h-full w-full bg-transparent text-transparent caret-transparent focus:outline-none'
                          />
                        </div>
                      </div>
                    )}

                    {(step === 'message' || step === 'sending' || step === 'done') && (
                      <p className='break-all'>
                        <button
                          type='button'
                          disabled={step === 'sending' || step === 'done'}
                          onClick={() => {
                            setError('')
                            setEmailCaret(email.length)
                            setStep('email')
                            focusStep('email')
                          }}
                          className='cursor-pointer text-left transition-opacity hover:opacity-75 disabled:cursor-default disabled:hover:opacity-100'
                        >
                          <span className='text-[#ff4829]'>$</span> email:{' '}
                          <span className='text-[#171412]'>{email.trim()}</span>
                        </button>
                      </p>
                    )}

                    {/* Step 3: $ message */}
                    {step === 'message' && (
                      <div className='space-y-1'>
                        <label htmlFor='terminal-message' className='block'>
                          <span className='text-[#ff4829]'>$</span> message:
                        </label>
                        <div className='relative pl-4'>
                          <div aria-hidden className='pointer-events-none min-h-[5.1em] whitespace-pre-wrap break-words'>
                            {message ? (
                              <>
                                {message.slice(0, messageCaret)}
                                <span className='terminal-cursor' />
                                {message.slice(messageCaret)}
                              </>
                            ) : (
                              <>
                                <span className='terminal-cursor' />
                                <span className='ml-0.5 text-[#77716e]/50'>Write your message here...</span>
                              </>
                            )}
                          </div>
                          <textarea
                            ref={messageInputRef}
                            id='terminal-message'
                            spellCheck={false}
                            value={message}
                            onChange={event => {
                              setMessage(event.target.value)
                              setMessageCaret(event.currentTarget.selectionStart ?? event.target.value.length)
                              if (error) setError('')
                            }}
                            onSelect={event => setMessageCaret(event.currentTarget.selectionStart ?? message.length)}
                            onKeyUp={event => setMessageCaret(event.currentTarget.selectionStart ?? message.length)}
                            onClick={event => setMessageCaret(event.currentTarget.selectionStart ?? message.length)}
                            onKeyDown={handleMessageKeyDown}
                            className='absolute inset-0 h-full w-full resize-none overflow-hidden bg-transparent pl-4 text-transparent caret-transparent focus:outline-none'
                          />
                        </div>
                      </div>
                    )}

                    {(step === 'sending' || step === 'done') && (
                      <div className='space-y-1'>
                        <p>
                          <span className='text-[#ff4829]'>$</span> message:
                        </p>
                        <p className='pl-4 whitespace-pre-wrap text-[#171412]/85'>{message.trim()}</p>
                      </div>
                    )}

                    {step === 'sending' && (
                      <p className='pt-2 text-[#77716e]'>
                        <span className='text-[#ff4829]'>$</span> dispatching message...
                        <span aria-hidden className='terminal-cursor ml-1.5' />
                      </p>
                    )}

                    {step === 'done' && (
                      <div className='space-y-1.5 pt-2'>
                        <p className='text-[#27c93f]'>
                          [200 OK] message delivered to {PORTFOLIO_EMAIL}
                        </p>
                        <p className='text-[12px] text-[#77716e]'># Expect a reply within 24–48 hours.</p>
                      </div>
                    )}

                    {error && (
                      <p role='alert' className='pt-1 text-[12.5px] text-[#ff4829]'>
                        err: {error}
                      </p>
                    )}
                  </div>

                  {/* Terminal footer bar */}
                  <div className='mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#171412]/10 pt-4 text-[11.5px] text-[#77716e]'>
                    <span>// reply within 24–48 hrs</span>
                    {step === 'name' && (
                      <button
                        type='button'
                        onClick={handleAdvanceFromName}
                        className='cursor-pointer text-[#171412] transition-colors hover:text-[#ff4829]'
                      >
                        [ Enter ↵ Continue ]
                      </button>
                    )}
                    {step === 'email' && (
                      <button
                        type='button'
                        onClick={handleAdvanceFromEmail}
                        className='cursor-pointer text-[#171412] transition-colors hover:text-[#ff4829]'
                      >
                        [ Enter ↵ Continue ]
                      </button>
                    )}
                    {step === 'message' && (
                      <button
                        type='button'
                        onClick={() => void submitMessage()}
                        className='cursor-pointer text-[#171412] transition-colors hover:text-[#ff4829]'
                      >
                        [ Shift + Enter ↵ Send ]
                      </button>
                    )}
                    {step === 'done' && (
                      <button
                        type='button'
                        onClick={handleReset}
                        className='cursor-pointer text-[#171412] transition-colors hover:text-[#ff4829]'
                      >
                        <span className='text-[#ff4829]'>$</span> new-message
                      </button>
                    )}
                  </div>
                </div>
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

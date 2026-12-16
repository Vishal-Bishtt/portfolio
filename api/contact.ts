import { createHmac, timingSafeEqual } from 'node:crypto'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DAILY_LIMIT = 4
const RATE_LIMIT_COOKIE = 'contact_rl'
const LIMIT_REACHED_MESSAGE = 'Maximum limit to send the mail has reached for today. Try again tomorrow.'

const ipDailyCounts = new Map<string, { day: string; count: number }>()

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function jsonResponse(body: Record<string, unknown>, status: number, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...extraHeaders,
    },
  })
}

function getUtcDayKey(now = new Date()): string {
  return now.toISOString().slice(0, 10)
}

function secondsUntilNextUtcDay(now = new Date()): number {
  const nextMidnight = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1)
  return Math.max(60, Math.ceil((nextMidnight - now.getTime()) / 1000))
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim()
    if (first) return first
  }
  const realIp = request.headers.get('x-real-ip')?.trim()
  return realIp || 'unknown'
}

function signRateLimitValue(payload: string, secret: string): string {
  return createHmac('sha256', secret).update(payload).digest('base64url')
}

function buildRateLimitCookie(day: string, count: number, secret: string, request: Request): string {
  const payload = `${day}.${count}`
  const sig = signRateLimitValue(payload, secret)
  const maxAge = secondsUntilNextUtcDay()
  const isHttps = request.headers.get('x-forwarded-proto') === 'https' || request.url.startsWith('https://')
  const secureFlag = isHttps ? '; Secure' : ''
  return `${RATE_LIMIT_COOKIE}=${payload}.${sig}; Path=/api/contact; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secureFlag}`
}

function readCookieCount(request: Request, today: string, secret: string): number {
  const cookieHeader = request.headers.get('cookie')
  if (!cookieHeader) return 0

  const cookies = cookieHeader.split(';')
  let rawValue = ''
  for (const part of cookies) {
    const trimmed = part.trim()
    if (trimmed.startsWith(`${RATE_LIMIT_COOKIE}=`)) {
      rawValue = trimmed.slice(RATE_LIMIT_COOKIE.length + 1)
      break
    }
  }
  if (!rawValue) return 0

  const parts = rawValue.split('.')
  if (parts.length !== 3) return 0
  const [day, countStr, sig] = parts
  if (day !== today) return 0

  const expectedSig = signRateLimitValue(`${day}.${countStr}`, secret)
  const sigBuf = Buffer.from(sig)
  const expectedBuf = Buffer.from(expectedSig)
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return 0
  }

  const parsed = Number.parseInt(countStr, 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
}

function getIpCount(ip: string, today: string): number {
  if (ip === 'unknown') return 0
  const entry = ipDailyCounts.get(ip)
  if (!entry || entry.day !== today) return 0
  return entry.count
}

function setIpCount(ip: string, today: string, count: number): void {
  if (ip === 'unknown') return
  if (ipDailyCounts.size > 500) {
    for (const [key, entry] of ipDailyCounts) {
      if (entry.day !== today) {
        ipDailyCounts.delete(key)
      }
    }
  }
  ipDailyCounts.set(ip, { day: today, count })
}

export async function POST(request: Request): Promise<Response> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return jsonResponse({ error: 'Email service is not configured.' }, 500)
  }

  const today = getUtcDayKey()
  const clientIp = getClientIp(request)
  const cookieCount = readCookieCount(request, today, apiKey)
  const ipCount = getIpCount(clientIp, today)
  const currentCount = Math.max(cookieCount, ipCount)

  if (currentCount >= DAILY_LIMIT) {
    return jsonResponse({ error: LIMIT_REACHED_MESSAGE }, 429)
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400)
  }

  if (!payload || typeof payload !== 'object') {
    return jsonResponse({ error: 'Invalid request payload.' }, 400)
  }

  const raw = payload as Record<string, unknown>
  const name = typeof raw.name === 'string' ? raw.name.trim() : ''
  const email = typeof raw.email === 'string' ? raw.email.trim() : ''
  const message = typeof raw.message === 'string' ? raw.message.trim() : ''

  if (!name || name.length > 120) {
    return jsonResponse({ error: 'Please provide your name (1–120 characters).' }, 400)
  }
  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return jsonResponse({ error: 'Please enter a valid email address.' }, 400)
  }
  if (!message || message.length > 5000) {
    return jsonResponse({ error: 'Please provide a message (1–5000 characters).' }, 400)
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || 'vishalbisht2005@gmail.com'
  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeMessage = escapeHtml(message).replaceAll('\n', '<br />')

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [toEmail],
        reply_to: email,
        subject: `Portfolio Note from ${name}`,
        text: `New message from your portfolio:\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #171412;">
            <h2 style="margin: 0 0 12px;">New Portfolio Correspondence</h2>
            <p style="margin: 0 0 6px;"><strong>Name:</strong> ${safeName}</p>
            <p style="margin: 0 0 16px;"><strong>Email:</strong> ${safeEmail}</p>
            <div style="padding: 12px 16px; background: #f6f4f0; border-left: 3px solid #ff4829;">
              ${safeMessage}
            </div>
          </div>
        `,
      }),
    })

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text()
      if (resendResponse.status === 429) {
        return jsonResponse({ error: 'Daily email limit reached. Please email directly.' }, 429)
      }
      console.error('Resend API error:', resendResponse.status, errorText)
      return jsonResponse({ error: 'Failed to send email. Please try again or email directly.' }, 502)
    }

    const nextCount = currentCount + 1
    setIpCount(clientIp, today, nextCount)
    const setCookie = buildRateLimitCookie(today, nextCount, apiKey, request)

    const data = (await resendResponse.json()) as { id?: string }
    return jsonResponse({ ok: true, id: data.id }, 200, { 'Set-Cookie': setCookie })
  } catch (err) {
    console.error('Failed to call Resend API:', err)
    return jsonResponse({ error: 'Failed to send email. Please try again or email directly.' }, 502)
  }
}

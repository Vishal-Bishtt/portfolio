const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

export async function POST(request: Request): Promise<Response> {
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

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return jsonResponse({ error: 'Email service is not configured.' }, 500)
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

    const data = (await resendResponse.json()) as { id?: string }
    return jsonResponse({ ok: true, id: data.id }, 200)
  } catch (err) {
    console.error('Failed to call Resend API:', err)
    return jsonResponse({ error: 'Failed to send email. Please try again or email directly.' }, 502)
  }
}

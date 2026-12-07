import { describe, expect, it } from 'vitest'
import html from '../../index.html?raw'
import vercelJson from '../../vercel.json?raw'

type Header = { key: string; value: string }

async function sha256Base64(text: string) {
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(text),
  )
  return btoa(String.fromCharCode(...new Uint8Array(digest)))
}

describe('csp', () => {
  const headers = (
    JSON.parse(vercelJson) as { headers: { headers: Header[] }[] }
  ).headers.flatMap((entry) => entry.headers)

  it('csp is enforced, not report-only', () => {
    expect(headers.some((h) => h.key === 'Content-Security-Policy')).toBe(true)
    expect(
      headers.some((h) => h.key === 'Content-Security-Policy-Report-Only'),
    ).toBe(false)
  })

  it('csp script hash matches the inline theme script', async () => {
    const header = headers.find((h) => h.key === 'Content-Security-Policy')
    const scriptSrc = header?.value
      .split(';')
      .map((d) => d.trim())
      .find((d) => d.startsWith('script-src'))

    const inline = [
      ...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g),
    ]
    expect(inline.length).toBeGreaterThan(0)
    for (const [, body] of inline) {
      const hash = await sha256Base64(body.replace(/\r\n/g, '\n'))
      expect(scriptSrc).toContain(`'sha256-${hash}'`)
    }
    expect(scriptSrc).not.toContain("'unsafe-inline'")
  })
})

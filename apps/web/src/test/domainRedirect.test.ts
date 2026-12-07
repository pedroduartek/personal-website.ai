import { describe, expect, it } from 'vitest'
import vercelJson from '../../vercel.json?raw'

type Redirect = {
  source: string
  has?: { type: string; value: string }[]
  destination: string
  permanent?: boolean
}

describe('domain redirect', () => {
  const { redirects = [] } = JSON.parse(vercelJson) as {
    redirects?: Redirect[]
  }
  const ptRedirect = redirects.find((r) =>
    r.has?.some((h) => h.type === 'host' && h.value.includes('pedroduartek')),
  )

  it('sends both .pt hosts to the canonical .com site, keeping the path', () => {
    // The chat API and Turnstile only accept the .com origin.
    expect(ptRedirect).toMatchObject({
      source: '/:path*',
      destination: 'https://www.pedroduartek.com/:path*',
      permanent: true,
    })
    const host = new RegExp(`^${ptRedirect?.has?.[0].value}$`)
    expect(host.test('pedroduartek.pt')).toBe(true)
    expect(host.test('www.pedroduartek.pt')).toBe(true)
    expect(host.test('www.pedroduartek.com')).toBe(false)
    expect(host.test('pedroduartek.com')).toBe(false)
  })
})

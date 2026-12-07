import { describe, expect, it } from 'vitest'
import vercelJson from '../../vercel.json?raw'

type Rewrite = { source: string; destination: string }

describe('vercel observability', () => {
  it('does not rewrite into /_vercel, which Vercel never routes to', () => {
    // A rewrite to /_vercel/* falls through to the SPA index.html, so the
    // analytics scripts must load from Vercel's default paths directly.
    const { rewrites } = JSON.parse(vercelJson) as { rewrites: Rewrite[] }

    expect(
      rewrites.filter((r) => r.destination.startsWith('/_vercel/')),
    ).toEqual([])
  })
})
